/* ============================================================================
   CHIFCHAF Lazy Game Module — casino (Phase 11 · v241)
   Loaded on demand via CHIF.loader.load('casino')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD, app, esc,
    CHIF_AVATARS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal,
    bgClearAnim, bgEsc, bgRecordWin, bgStopAi, cahStopAll, catShowToast, cgStop,
    chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifApplyGameModeClasses,
    chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe,
    chifIsPermErr, chifIsTvDevice, chifMergeLocalClaims, chifNormId, chifQrLobbyCardHtml,
    chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims,
    chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom,
    chifUidJitterMs, clearSession, doStopAll, ekShuf, ekStopAll, ekUid, fsButtonsHtml,
    fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses,
    tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml,
    tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides
  } = H;

// ============================================================================
// CHIFCHAF CASINO ROYALE (v130)
// Blackjack · European Roulette (3D Ball Drop) · Neon Slots (3-Row Reels) ·
// Ride the Bus · Casino Crash — Full Custom WebAudio SFX & Chifchaf Coin SVG
// ============================================================================
var casScreen="",casHubTab="games",casGame="blackjack",casCurr="normal";
var casStartStack=500,casFreeBal=500;
var casErr="",casBusy=false,casSyncErr=false,casMsg="",casMsgType="ok";
var casRoom="",casHost=false,casMeta={},casOnPlayers={},casOnState={},casJoinCode="";
var casUn=[],casProcessedActs=new Set(),casHostBusy=false;
var casBet=25,casExAmt=1,casRlBets={},casRlAngle=0,casRlSpinning=false,casRlLastNum=null;
var casRlBallAngle=-90,casRlBallRad=30.2,casRlBallVisible=false,casRlRaf=null;
var casSlotReels=["7️⃣","💎","👑"],casSlotSpinning=false,casSlotMsg="",casSlotWon=false,casSlotRaf=null;
var casBj=null,casBus=null,casCrash=null,casCrashInt=null,casCrashLastTick=0;
var casOnAnimKey="",casOnAnimBusy=false,casOnCrashInt=null;
var casAdmGiftId="",casAdmGiftAmt="500";

const CAS_STACK_PRESETS=[100,250,500,1000,2500,5000];
const CAS_RED_NUMS=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const CAS_WHEEL_ORDER=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const CAS_SLOT_SYMS=[
  {s:"🍒",w:30,m3:4,m2:1.5},
  {s:"🍋",w:26,m3:6,m2:1.5},
  {s:"🔔",w:20,m3:10,m2:2},
  {s:"🍀",w:14,m3:14,m2:2},
  {s:"💎",w:7,m3:20,m2:3},
  {s:"7️⃣",w:4,m3:35,m2:4},
  {s:"👑",w:2,m3:60,m2:5}
];
const CAS_SLOT_POOL=CAS_SLOT_SYMS.map(x=>x.s);
const CAS_GAME_META={
  blackjack:{id:"blackjack",name:"Blackjack",ico:"🃏",cls:"g-bj",desc:"Beat the Dealer to 21 · Hit, Stand, Double Down & 3:2 Naturals"},
  roulette:{id:"roulette",name:"European Roulette",ico:"🎡",cls:"g-rl",desc:"37-pocket wheel · Realistic 3D ball drop, deflector bounces & 36× numbers"},
  slots:{id:"slots",name:"Neon Jackpot Slots",ico:"🎰",cls:"g-sl",desc:"3 scrolling neon reels · Reel-3 suspense, 777 & Crown Jackpots"},
  ridethebus:{id:"ridethebus",name:"Ride the Bus",ico:"🚌",cls:"g-rtb",desc:"4-stage card gauntlet · Climb Red/Black → Hi/Lo → In/Out → Suit!"},
  crash:{id:"crash",name:"Casino Crash",ico:"🚀",cls:"g-cr",desc:"Watch the multiplier rocket climb · Cash Out before BOOM!"}
};

function casNormMode(m){return m==="normal"?"normal":"tokens"}
function casCoinIco(sz=16){return typeof chifCoinSvg==="function"?chifCoinSvg(sz):"CC"}
function casMsgHtml(txt){
  return bgEsc(String(txt||"")).replace(/\{\{CC\}\}/g,()=>casCoinIco(15));
}

function casDefaultCfg(){
  return {
    starterTokens:0,
    defaultFreeStack:500,
    tokensPerCoin:100,
    tokensToCoinCost:120,
    allowCashout:true,
    noRebuy:true,
    minBetTok:10,
    maxBetTok:500,
    bjNatMult:2.5,
    rlStraightMult:36,
    rlDozenMult:3,
    rlEvenMult:2,
    slotsJackpotMult:35,
    slotsPairMult:1.5,
    busM1:1.8,
    busM2:3,
    busM3:5,
    busM4:15,
    crashHouseEdge:0.06,
    missions:[
      {id:"m_any_250",title:"First Taste of Gold",mode:"any",target:250,reward:2,repeatable:false},
      {id:"m_bj_400",title:"Blackjack Shark",mode:"blackjack",target:400,reward:3,repeatable:false},
      {id:"m_rl_500",title:"Wheel Spinner",mode:"roulette",target:500,reward:4,repeatable:false},
      {id:"m_sl_600",title:"Jackpot Hunter",mode:"slots",target:600,reward:4,repeatable:false},
      {id:"m_bus_400",title:"Bus Survivor",mode:"ridethebus",target:400,reward:4,repeatable:false},
      {id:"m_any_1500",title:"High Roller Grind",mode:"any",target:1500,reward:10,repeatable:true}
    ]
  };
}

function casGetCfg(){
  const d=casDefaultCfg();
  const r=(typeof H.admCfg!=="undefined"&&H.admCfg&&H.admCfg.casino&&typeof H.admCfg.casino==="object")?H.admCfg.casino:{};
  const num=(k,mn,mx)=>{const v=+r[k];return Number.isFinite(v)?Math.max(mn,Math.min(mx,v)):d[k]};
  const missions=Array.isArray(r.missions)?r.missions.map((m,i)=>({
    id:String(m?.id||("m_"+i)),
    title:String(m?.title||"Casino Mission").slice(0,42),
    mode:["any","blackjack","roulette","slots","ridethebus","crash"].includes(m?.mode)?m.mode:"any",
    target:Math.max(10,+m?.target||250),
    reward:Math.max(0.5,Math.round((+m?.reward||2)*10)/10),
    repeatable:Boolean(m?.repeatable)
  })):d.missions.map(x=>({...x}));
  return {
    starterTokens:num("starterTokens",0,50000),
    defaultFreeStack:num("defaultFreeStack",50,100000),
    tokensPerCoin:num("tokensPerCoin",1,10000),
    tokensToCoinCost:num("tokensToCoinCost",1,20000),
    allowCashout:r.allowCashout!==undefined?Boolean(r.allowCashout):d.allowCashout,
    noRebuy:r.noRebuy!==undefined?Boolean(r.noRebuy):d.noRebuy,
    minBetTok:num("minBetTok",1,5000),
    maxBetTok:num("maxBetTok",10,100000),
    bjNatMult:num("bjNatMult",1.5,10),
    rlStraightMult:num("rlStraightMult",5,100),
    rlDozenMult:num("rlDozenMult",1.5,10),
    rlEvenMult:num("rlEvenMult",1.2,5),
    slotsJackpotMult:num("slotsJackpotMult",5,200),
    slotsPairMult:num("slotsPairMult",1,10),
    busM1:num("busM1",1.1,5),
    busM2:num("busM2",1.5,12),
    busM3:num("busM3",2,25),
    busM4:num("busM4",3,60),
    crashHouseEdge:num("crashHouseEdge",0.01,0.25),
    missions
  };
}

// --- WALLET HELPERS (NORMAL FREE SESSION CHIPS vs EXCHANGED CASINO TOKENS) ---
function casEnsureStarterTokens(){
  if(typeof H.chifAcctData.casinoTokens!=="number"){
    const st=casGetCfg().starterTokens;
    H.chifAcctData.casinoTokens=st;
    if(typeof chifAcctPersist==="function")chifAcctPersist({casinoTokens:st});
  }
}
function casTokens(){casEnsureStarterTokens();return Math.max(0,Math.floor(+H.chifAcctData.casinoTokens||0))}
function casCoins(){return Math.max(0,Math.round((+H.chifAcctData.coins||0)*10)/10)}
function casOnlineMyFreeStack(){
  if(casRoom&&casScreen==="on-play"&&casOnState?.seats?.[H.uid]&&typeof casOnState.seats[H.uid].stack==="number"){
    return Math.max(0,Math.floor(casOnState.seats[H.uid].stack));
  }
  if(casRoom&&casMeta?.startStack)return Math.max(10,Math.floor(+casMeta.startStack||500));
  return Math.max(0,Math.floor(casFreeBal));
}
function casBal(mode){
  const m=casNormMode(mode||casCurr);
  if(m==="normal")return casRoom?casOnlineMyFreeStack():Math.max(0,Math.floor(casFreeBal));
  return casTokens();
}
function casMinBet(mode){
  const m=casNormMode(mode||casCurr);
  if(m==="normal"){
    const b=casBal("normal");
    if(b>0&&b<5)return 1;
    return 5;
  }
  return casGetCfg().minBetTok;
}
function casMaxBet(mode){
  const m=casNormMode(mode||casCurr);
  if(m==="normal")return Math.max(100,casBal("normal"),casStartStack);
  return casGetCfg().maxBetTok;
}
function casDefaultBet(mode){
  const m=casNormMode(mode||casCurr);
  const b=casBal(m),mn=casMinBet(m),mx=casMaxBet(m);
  const base=m==="normal"?(casStartStack>=2000?100:(casStartStack<=200?10:25)):Math.max(mn,25);
  return Math.max(mn,Math.min(mx,b>0?Math.min(base,b):base));
}
function casFmt(amt,mode){
  const m=casNormMode(mode||casCurr);
  const v=Math.floor(+amt||0);
  return m==="normal"?(v.toLocaleString()+" 🍃"):(v.toLocaleString()+" 🎟️");
}
function casIsBroke(mode){
  const m=casNormMode(mode||casCurr);
  if(m==="normal")return casBal("normal")<1;
  const c=casGetCfg();
  if(!c.noRebuy)return false;
  return casTokens()<c.minBetTok;
}

async function casDeltaBal(delta,mode,gameKey,countForMission=true){
  const m=casNormMode(mode||casCurr);
  if(m==="normal"){
    const cur=Math.max(0,Math.floor(casFreeBal));
    if(delta<0&&cur+delta<0)return false;
    casFreeBal=Math.max(0,Math.floor(cur+delta));
    return true;
  }
  const cur=casTokens();
  const nxt=Math.max(0,Math.floor(cur+delta));
  if(delta<0&&cur+delta<0)return false;
  const patch={casinoTokens:nxt};
  if(delta>0&&countForMission){
    const st={...(H.chifAcctData.casinoStats||{})};
    st.any=(+st.any||0)+Math.floor(delta);
    if(gameKey)st[gameKey]=(+st[gameKey]||0)+Math.floor(delta);
    patch.casinoStats=st;
  }
  await chifAcctPersist(patch);
  return true;
}

function casMissionProgress(m){
  const st=H.chifAcctData.casinoStats||{};
  const cl=H.chifAcctData.casinoClaims||{};
  const total=+st[m.mode]||0;
  const claimedCount=+cl[m.id]||0;
  if(m.repeatable){
    const avail=Math.floor(total/m.target)-claimedCount;
    const rem=total-(claimedCount*m.target);
    return {total,claimedCount,canClaim:avail>0,avail:Math.max(0,avail),cur:Math.min(m.target,Math.max(0,rem)),done:false};
  }
  const done=claimedCount>0;
  return {total,claimedCount,canClaim:!done&&total>=m.target,avail:(!done&&total>=m.target)?1:0,cur:Math.min(m.target,total),done};
}
function casClaimableMissionCount(){
  return casGetCfg().missions.filter(m=>casMissionProgress(m).canClaim).length;
}
async function casClaimMission(mid){
  const cfg=casGetCfg();
  const m=cfg.missions.find(x=>x.id===mid);
  if(!m)return;
  const pr=casMissionProgress(m);
  if(!pr.canClaim)return;
  const cl={...(H.chifAcctData.casinoClaims||{})};
  cl[m.id]=(+cl[m.id]||0)+1;
  await chifAcctPersist({casinoClaims:cl});
  await chifAcctAddCoins(m.reward,"Mission: "+m.title);
  casMsg="🎯 Claimed +"+m.reward+" {{CC}} from \""+m.title+"\"!";
  casMsgType="win";
  casRender();
}

// --- CARD DECK HELPERS ---
function casNewShoe(decks=4){
  const suits=["♠","♥","♦","♣"],ranks=["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  const d=[];
  for(let n=0;n<decks;n++)for(const s of suits)for(const r of ranks)d.push({r,s});
  for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
  return d;
}
function casBjVal(hand){
  let sum=0,aces=0;
  for(const c of (hand||[])){
    if(c.r==="A"){sum+=11;aces++}
    else if(["K","Q","J"].includes(c.r))sum+=10;
    else sum+=+c.r;
  }
  while(sum>21&&aces>0){sum-=10;aces--}
  return sum;
}
function casCardRankNum(r){
  if(r==="A")return 14;
  if(r==="K")return 13;
  if(r==="Q")return 12;
  if(r==="J")return 11;
  return +r;
}
function casCardHtml(c,hidden=false){
  if(hidden)return '<div class="cas-pcard back">♠</div>';
  const red=(c.s==="♥"||c.s==="♦");
  return '<div class="cas-pcard'+(red?' red':'')+'"><span class="r">'+c.r+c.s+'</span><span class="m">'+c.s+'</span><span class="r" style="align-self:flex-end;transform:rotate(180deg)">'+c.r+c.s+'</span></div>';
}

// --- LIFECYCLE & ANIMATION CLEANUP ---
function casR(p){return ref(db,"rooms/"+casRoom+"/"+p)}
function casStopOnline(){casUn.forEach(u=>{try{u()}catch(_){}});casUn=[]}
function casClearCrashInt(){
  if(casCrashInt){clearInterval(casCrashInt);casCrashInt=null}
  if(casOnCrashInt){clearInterval(casOnCrashInt);casOnCrashInt=null}
}
function casClearAnims(){
  if(casRlRaf){cancelAnimationFrame(casRlRaf);casRlRaf=null}
  if(casSlotRaf){cancelAnimationFrame(casSlotRaf);casSlotRaf=null}
  casClearCrashInt();
  casRlSpinning=false;casSlotSpinning=false;casOnAnimBusy=false;
}
function casStopAll(){
  casStopOnline();casClearAnims();
  document.body.classList.remove("cas-studio-on");
  casScreen="";casErr="";casBusy=false;casSyncErr=false;casMsg="";
  casRoom="";casHost=false;casMeta={};casOnPlayers={};casOnState={};
  casRlBets={};casRlBallVisible=false;casSlotWon=false;casOnAnimKey="";
  casBj=null;casBus=null;casCrash=null;casProcessedActs.clear();casHostBusy=false;
}
var casOpenedFromHub=false;
function casOpenHub(startTab="games"){
  if(chifIsFamilySafe()){chifShowFamilyBlockedToast();return}
  if(typeof cgStop==="function")cgStop();
  if(typeof bgClearAnim==="function")bgClearAnim();
  if(typeof doStopAll==="function")doStopAll();
  casStopAll();
  casEnsureStarterTokens();
  casStartStack=casGetCfg().defaultFreeStack||500;
  casFreeBal=casStartStack;
  casOpenedFromHub=true;
  casScreen="hub";casHubTab=["games","exchange","missions"].includes(startTab)?startTab:"games";
  casRender();
}
function casOpenGame(gameId,fromHub=false){
  if(chifIsFamilySafe()){chifShowFamilyBlockedToast();return}
  if(typeof cgStop==="function")cgStop();
  if(typeof bgClearAnim==="function")bgClearAnim();
  if(typeof doStopAll==="function")doStopAll();
  casStopAll();
  casEnsureStarterTokens();
  casOpenedFromHub=Boolean(fromHub);
  casGame=CAS_GAME_META[gameId]?gameId:"blackjack";
  casCurr=casNormMode(casCurr);
  casStartStack=Math.max(10,+casStartStack||casGetCfg().defaultFreeStack||500);
  casFreeBal=casStartStack;
  casBet=casDefaultBet(casCurr);
  casScreen="mode";
  casRender();
}

// ============================================================================
// REALISTIC ROULETTE 3D BALL-DROP ENGINE (SHARED BY OFFLINE & ONLINE!)
// ============================================================================
function casPositionRlBall(stageEl,ballEl,angleDeg,radPct,scaleVal){
  if(!stageEl||!ballEl)return;
  const w=stageEl.clientWidth||260;
  const rPx=(radPct/100)*w;
  const rad=angleDeg*Math.PI/180;
  const x=rPx*Math.cos(rad);
  const y=rPx*Math.sin(rad);
  ballEl.style.opacity="1";
  ballEl.style.transform="translate3d("+x.toFixed(2)+"px,"+y.toFixed(2)+"px,0) scale("+(scaleVal||1).toFixed(3)+")";
}

function casRunRouletteAnim(winNum,onDone){
  if(casRlRaf){cancelAnimationFrame(casRlRaf);casRlRaf=null}
  const winIdx=Math.max(0,CAS_WHEEL_ORDER.indexOf(winNum));
  const segDeg=360/37;
  const pocketLocalDeg=(winIdx+0.5)*segDeg-90;
  const rStart=casRlAngle;
  // Smooth clockwise rotor spin (~3.3 turns)
  const rDelta=360*3+60+Math.random()*220;
  const rEnd=rStart+rDelta;

  const dur=3850;
  const tLock=0.80; // Ball drops cleanly into exact pocket at 80% progress
  const easeOut3=t=>1-Math.pow(1-t,3);
  const rotorAt=t=>rStart+rDelta*easeOut3(Math.min(1,t));

  // World angle of winning pocket right when the ball locks in
  const lockWorldDeg=pocketLocalDeg+rotorAt(tLock);
  // Launch ball counter-clockwise (~5.5 CCW orbits before settling into pocket!)
  const bStart=lockWorldDeg+(360*5)+(140+Math.random()*120);
  const bDropDist=bStart-lockWorldDeg;

  let startTs=0,lastRollTs=0,lastRollAng=bStart;
  const bounceMarks=[0.52,0.61,0.68,0.74,0.79];
  let bounceIdx=0,settledSfx=false;

  window.CHIF_SFX?.play("rlLaunch");

  const step=now=>{
    if(!startTs)startTs=now;
    const t=Math.min(1,(now-startTs)/dur);
    const curRotor=rotorAt(t);
    casRlAngle=curRotor;

    let curBallAng=0,curRad=44.5,curScale=1;
    if(t<tLock){
      const u=t/tLock;
      // Smooth CCW deceleration into exact winning pocket angle
      const easedU=1-Math.pow(1-u,2.35);
      curBallAng=bStart-bDropDist*easedU;

      if(t<0.42){
        // Phase 1: High-speed outer wooden rim orbit
        curRad=44.4;
        const speed=Math.max(0.25,1.45-t*2.1);
        if(Math.abs(lastRollAng-curBallAng)>=42&&(now-lastRollTs)>45){
          lastRollAng=curBallAng;lastRollTs=now;
          window.CHIF_SFX?.play("rlBallRoll",speed);
        }
      }else if(t<0.55){
        // Phase 2: Spiral inward off rim toward diamond deflectors
        const d=(t-0.42)/0.13;
        curRad=44.4-8.4*(d*d);
        if(Math.abs(lastRollAng-curBallAng)>=38&&(now-lastRollTs)>62){
          lastRollAng=curBallAng;lastRollTs=now;
          window.CHIF_SFX?.play("rlBallRoll",0.55);
        }
      }else{
        // Phase 3: Deflector strike + damped fret-hopping bounces into pocket!
        const b=(t-0.55)/(tLock-0.55); // 0..1
        const decay=Math.pow(1-b,1.55);
        const hop=Math.abs(Math.sin(b*Math.PI*4.5))*5.8*decay;
        curRad=30.0+hop+(1-b)*3.8;
        curScale=1+hop*0.032;
        // Subtle angular jitter when glancing off frets
        curBallAng+=Math.sin(b*Math.PI*9)*4.2*decay;
      }

      while(bounceIdx<bounceMarks.length&&t>=bounceMarks[bounceIdx]){
        const strength=1-bounceIdx*0.16;
        window.CHIF_SFX?.play("rlFretBounce",strength);
        bounceIdx++;
      }
    }else{
      // Phase 4: Locked inside exact winning pocket — rides smoothly with rotor!
      curBallAng=pocketLocalDeg+curRotor;
      const s=(t-tLock)/(1-tLock);
      const settleHop=s<0.25?Math.sin((s/0.25)*Math.PI)*1.1:0;
      curRad=29.8+settleHop;
      curScale=1+settleHop*0.02;
      if(!settledSfx){
        settledSfx=true;
        window.CHIF_SFX?.play("rlSettle");
      }
    }

    casRlBallAngle=curBallAng;
    casRlBallRad=curRad;
    casRlBallVisible=true;

    const stageEl=document.getElementById("cas-rl-stage");
    const rotorEl=document.getElementById("cas-rl-rotor");
    const ballEl=document.getElementById("cas-rl-ball");
    if(rotorEl)rotorEl.style.transform="rotate("+curRotor.toFixed(2)+"deg)";
    if(ballEl){
      ballEl.classList.toggle("settled",t>=tLock);
      casPositionRlBall(stageEl,ballEl,curBallAng,curRad,curScale);
    }

    if(t<1){
      casRlRaf=requestAnimationFrame(step);
    }else{
      casRlRaf=null;
      if(typeof onDone==="function")onDone();
    }
  };
  casRlRaf=requestAnimationFrame(step);
}

// ============================================================================
// REALISTIC 3-ROW SCROLLING NEON SLOTS ENGINE (SHARED BY OFFLINE & ONLINE!)
// ============================================================================
function casSlotNeighbor(sym,dir){
  const idx=CAS_SLOT_POOL.indexOf(sym);
  const n=CAS_SLOT_POOL.length;
  return CAS_SLOT_POOL[((idx===-1?0:idx)+dir+n)%n];
}
function casBuildReelStripHtml(syms){
  return syms.map(s=>'<div class="cas-reel-cell">'+s+'</div>').join("");
}

function casRunSlotsAnim(finalSyms,onDone){
  if(casSlotRaf){cancelAnimationFrame(casSlotRaf);casSlotRaf=null}
  const cellH=48;
  const pairSuspense=(finalSyms[0]===finalSyms[1]);
  const stopTimes=[960,1580,pairSuspense?2920:2160];
  const counts=[16,24,pairSuspense?42:32];
  const strips=[],stopped=[false,false,false];
  let suspenseFired=false,lastTickTs=0;

  for(let r=0;r<3;r++){
    const arr=[];
    const cur=casSlotReels[r]||"7️⃣";
    // Start view: [prev, cur, next] at top (scroll index 0)
    arr.push(casSlotNeighbor(cur,-1),cur,casSlotNeighbor(cur,1));
    for(let k=0;k<counts[r];k++)arr.push(CAS_SLOT_POOL[Math.floor(Math.random()*CAS_SLOT_POOL.length)]);
    // Final view at bottom: [prevFinal, finalSym, nextFinal]
    const fs=finalSyms[r];
    arr.push(casSlotNeighbor(fs,-1),fs,casSlotNeighbor(fs,1));
    strips.push(arr);

    const el=document.getElementById("cas-sl-strip-"+r);
    const winEl=document.getElementById("cas-sl-win-"+r);
    if(el){
      el.innerHTML=casBuildReelStripHtml(arr);
      el.style.transform="translate3d(0,0,0)";
      el.style.filter="none";
    }
    if(winEl){winEl.classList.remove("locked","suspense","won-reel")}
  }

  window.CHIF_SFX?.play("slPull");
  let startTs=0;
  const maxDur=stopTimes[2]+180;

  const tick=now=>{
    if(!startTs)startTs=now;
    const elapsed=now-startTs;
    let anySpinning=false;

    for(let r=0;r<3;r++){
      const el=document.getElementById("cas-sl-strip-"+r);
      const winEl=document.getElementById("cas-sl-win-"+r);
      const totalPx=(strips[r].length-3)*cellH;
      const dur=stopTimes[r];

      if(elapsed<dur){
        anySpinning=true;
        const u=elapsed/dur;
        // Fast start -> high speed -> crisp cubic ease-out deceleration
        const eased=1-Math.pow(1-u,2.75);
        const y=-totalPx*eased;
        const vel=2.75*Math.pow(1-u,1.75);
        const blurPx=Math.min(3.5,Math.max(0,(vel-0.65)*1.55));
        if(el){
          el.style.transform="translate3d(0,"+y.toFixed(1)+"px,0)";
          el.style.filter=blurPx>0.2?("blur("+blurPx.toFixed(1)+"px)"):"none";
        }
      }else{
        // Short snappy mechanical spring overshoot bounce (150ms)
        const ov=Math.min(1,(elapsed-dur)/150);
        const bounce=ov<1?Math.sin(ov*Math.PI)*9*(1-ov):0;
        if(el){
          el.style.transform="translate3d(0,"+(-totalPx-bounce).toFixed(1)+"px,0)";
          el.style.filter="none";
        }
        if(!stopped[r]){
          stopped[r]=true;
          window.CHIF_SFX?.play("slReelStop",r);
          if(winEl){winEl.classList.remove("suspense");winEl.classList.add("locked")}
          // Trigger Reel-3 Golden Suspense if Reels 1 & 2 match!
          if(r===1&&pairSuspense&&!suspenseFired){
            suspenseFired=true;
            const w2=document.getElementById("cas-sl-win-2");
            if(w2)w2.classList.add("suspense");
            window.CHIF_SFX?.play("slSuspense");
          }
        }
      }
    }

    if(anySpinning&&(now-lastTickTs)>82){
      lastTickTs=now;
      window.CHIF_SFX?.play("slReelTick");
    }

    if(elapsed<maxDur){
      casSlotRaf=requestAnimationFrame(tick);
    }else{
      casSlotRaf=null;
      casSlotReels=[...finalSyms];
      if(typeof onDone==="function")onDone();
    }
  };
  casSlotRaf=requestAnimationFrame(tick);
}

// ============================================================================
// CRASH LIVE SVG CURVE UPDATER
// ============================================================================
function casUpdateCrashCurve(mult,isBoom){
  const pathEl=document.getElementById("cas-cr-path");
  const areaEl=document.getElementById("cas-cr-area");
  const rockEl=document.getElementById("cas-cr-rocket");
  const prog=Math.min(1,Math.log(Math.max(1,mult))/Math.log(12));
  const xEnd=18+prog*264;
  const yEnd=128-Math.pow(prog,1.15)*104;
  const cx=18+(xEnd-18)*0.62;
  const cy=128-(128-yEnd)*0.16;
  const d="M 18 128 Q "+cx.toFixed(1)+" "+cy.toFixed(1)+" "+xEnd.toFixed(1)+" "+yEnd.toFixed(1);
  if(pathEl){
    pathEl.setAttribute("d",d);
    pathEl.setAttribute("stroke",isBoom?"#ef4444":(mult>=3?"#fde047":"#4ade80"));
  }
  if(areaEl){
    areaEl.setAttribute("d",d+" L "+xEnd.toFixed(1)+" 128 Z");
    areaEl.setAttribute("fill",isBoom?"rgba(239,68,68,.2)":"rgba(74,222,128,.16)");
  }
  if(rockEl&&!isBoom){
    const lift=Math.min(16,prog*16);
    const tilt=-12-prog*18;
    rockEl.style.transform="translateY(-"+lift.toFixed(1)+"px) rotate("+tilt.toFixed(1)+"deg) scale("+(1+prog*0.18).toFixed(2)+")";
  }
}

// ============================================================================
// OFFLINE GAME ENGINES (BLACKJACK, ROULETTE, SLOTS, RIDE THE BUS, CRASH)
// ============================================================================
// 1) OFFLINE BLACKJACK
async function casBjDeal(){
  const bet=Math.min(casMaxBet(),Math.max(casMinBet(),Math.floor(casBet)));
  if(casIsBroke()||casBal()<bet){casErr=casCurr==="normal"?"Out of Free Chips — tap Refill below!":"Not enough Casino Tokens! Exchange Coins at the Cage.";casRender();return}
  const ok=await casDeltaBal(-bet,casCurr,"blackjack",false);
  if(!ok){casErr="Insufficient balance.";casRender();return}
  const shoe=casNewShoe(4);
  const player=[shoe.pop(),shoe.pop()],dealer=[shoe.pop(),shoe.pop()];
  casBj={shoe,player,dealer,bet,curr:casCurr,phase:"play",msg:"Hit, Stand, or Double Down!",winAmt:0};
  window.CHIF_SFX?.play("cardDeal");
  if(casBjVal(player)===21)await casBjSettle(true);
  else casRender();
}
async function casBjHit(){
  if(!casBj||casBj.phase!=="play")return;
  casBj.player.push(casBj.shoe.pop());
  window.CHIF_SFX?.play("cardFlip");
  const pv=casBjVal(casBj.player);
  if(pv>=21)await casBjSettle(false);
  else casRender();
}
async function casBjDouble(){
  if(!casBj||casBj.phase!=="play"||casBj.player.length!==2)return;
  if(casBal(casBj.curr)<casBj.bet){casErr="Not enough balance to Double Down!";casRender();return}
  const ok=await casDeltaBal(-casBj.bet,casBj.curr,"blackjack",false);
  if(!ok)return;
  casBj.bet=Math.floor(casBj.bet*2);
  casBj.player.push(casBj.shoe.pop());
  window.CHIF_SFX?.play("cardFlip");
  await casBjSettle(false);
}
async function casBjSettle(isNatural){
  if(!casBj)return;
  const cfg=casGetCfg();
  const pv=casBjVal(casBj.player);
  if(pv<=21){while(casBjVal(casBj.dealer)<17)casBj.dealer.push(casBj.shoe.pop())}
  const dv=casBjVal(casBj.dealer);
  let payout=0,msg="",tone="";
  if(pv>21){msg="💥 BUST ("+pv+")! Dealer takes the pot.";tone="lose";window.CHIF_SFX?.play("lose")}
  else if(isNatural&&dv!==21){payout=Math.round(casBj.bet*cfg.bjNatMult);msg="🃏 BLACKJACK! Paid "+casFmt(payout,casBj.curr)+"!";tone="win";window.CHIF_SFX?.play("win")}
  else if(dv>21||pv>dv){payout=Math.round(casBj.bet*2);msg="🏆 YOU WIN ("+pv+" vs "+dv+")! Paid "+casFmt(payout,casBj.curr)+"!";tone="win";window.CHIF_SFX?.play("win")}
  else if(pv===dv){payout=casBj.bet;msg="🤝 PUSH ("+pv+" vs "+dv+") — Bet returned.";tone="";window.CHIF_SFX?.play("soft")}
  else{msg="🏦 DEALER WINS ("+dv+" vs "+pv+").";tone="lose";window.CHIF_SFX?.play("lose")}
  if(payout>0)await casDeltaBal(payout,casBj.curr,"blackjack",payout>casBj.bet);
  casBj.phase="done";casBj.msg=msg;casBj.tone=tone;casBj.winAmt=payout;
  casRender();
}

// 2) OFFLINE EUROPEAN ROULETTE (WITH REAL 3D BALL DROP + DEFLECTOR PHYSICS)
function casRlColor(n){return n===0?"g":(CAS_RED_NUMS.has(n)?"r":"b")}
function casRlTotalBet(){return Object.values(casRlBets).reduce((a,b)=>a+(+b||0),0)}
function casRlPlace(key){
  if(casRlSpinning||casIsBroke())return;
  const amt=Math.min(casMaxBet(),Math.max(casMinBet(),Math.floor(casBet)));
  const curTot=casRlTotalBet();
  if(curTot+amt>casBal()){casErr="Not enough balance for more chips!";casRender();return}
  if(casCurr==="tokens"&&curTot+amt>casMaxBet()*4){casErr="Table max reached for this spin.";casRender();return}
  casRlBets[key]=Math.floor((+casRlBets[key]||0)+amt);
  window.CHIF_SFX?.play("chip");
  casRender();
}
async function casRlSpin(){
  if(casRlSpinning)return;
  const total=casRlTotalBet();
  if(total<=0){casErr="Tap the Roulette felt to place at least 1 bet!";casRender();return}
  if(casBal()<total){casErr="Not enough balance!";casRender();return}
  const spinMode=casCurr;
  const ok=await casDeltaBal(-total,spinMode,"roulette",false);
  if(!ok)return;
  casRlSpinning=true;casMsg="🎡 No more bets — ivory ball in motion…";casMsgType="";
  const winNum=CAS_WHEEL_ORDER[Math.floor(Math.random()*37)];
  casRender();

  casRunRouletteAnim(winNum,async()=>{
    casRlSpinning=false;casRlLastNum=winNum;
    const cfg=casGetCfg();
    let payout=0;
    for(const [k,v] of Object.entries(casRlBets)){
      const stake=+v||0;if(!stake)continue;
      if(k==="red"&&CAS_RED_NUMS.has(winNum))payout+=stake*cfg.rlEvenMult;
      else if(k==="black"&&winNum!==0&&!CAS_RED_NUMS.has(winNum))payout+=stake*cfg.rlEvenMult;
      else if(k==="even"&&winNum!==0&&winNum%2===0)payout+=stake*cfg.rlEvenMult;
      else if(k==="odd"&&winNum%2===1)payout+=stake*cfg.rlEvenMult;
      else if(k==="low"&&winNum>=1&&winNum<=18)payout+=stake*cfg.rlEvenMult;
      else if(k==="high"&&winNum>=19&&winNum<=36)payout+=stake*cfg.rlEvenMult;
      else if(k==="d1"&&winNum>=1&&winNum<=12)payout+=stake*cfg.rlDozenMult;
      else if(k==="d2"&&winNum>=13&&winNum<=24)payout+=stake*cfg.rlDozenMult;
      else if(k==="d3"&&winNum>=25&&winNum<=36)payout+=stake*cfg.rlDozenMult;
      else if(k.startsWith("n_")&&+k.slice(2)===winNum)payout+=stake*cfg.rlStraightMult;
    }
    payout=Math.round(payout);
    const colLbl=winNum===0?"GREEN 0":(CAS_RED_NUMS.has(winNum)?"RED "+winNum:"BLACK "+winNum);
    if(payout>0){
      await casDeltaBal(payout,spinMode,"roulette",true);
      casMsg="🎡 Ball settled in "+colLbl+"! You WON "+casFmt(payout,spinMode)+"!";
      casMsgType="win";window.CHIF_SFX?.play("win");
    }else{
      casMsg="🎡 Ball settled in "+colLbl+". No hits this spin.";
      casMsgType="lose";window.CHIF_SFX?.play("lose");
    }
    casRlBets={};
    casRender();
  });
}

// 3) OFFLINE NEON JACKPOT SLOTS (WITH 3-ROW SCROLLING REELS & SUSPENSE)
function casRollSlotSym(){
  const tot=CAS_SLOT_SYMS.reduce((a,b)=>a+b.w,0);
  let r=Math.random()*tot;
  for(const x of CAS_SLOT_SYMS){r-=x.w;if(r<=0)return x}
  return CAS_SLOT_SYMS[0];
}
async function casSpinSlots(){
  if(casSlotSpinning)return;
  const bet=Math.min(casMaxBet(),Math.max(casMinBet(),Math.floor(casBet)));
  if(casIsBroke()||casBal()<bet){casErr=casCurr==="normal"?"Out of Free Chips — tap Refill below!":"Not enough Casino Tokens!";casRender();return}
  const spinMode=casCurr;
  const ok=await casDeltaBal(-bet,spinMode,"slots",false);
  if(!ok)return;
  const r1=casRollSlotSym(),r2=casRollSlotSym(),r3=casRollSlotSym();
  casSlotSpinning=true;casSlotWon=false;
  casSlotMsg="🎰 Reels rolling…";casMsgType="";
  casRender();

  casRunSlotsAnim([r1.s,r2.s,r3.s],async()=>{
    casSlotSpinning=false;
    const cfg=casGetCfg();
    let mult=0;
    if(r1.s===r2.s&&r2.s===r3.s){
      mult=(r1.s==="7️⃣"||r1.s==="👑")?cfg.slotsJackpotMult:r1.m3;
    }else if(r1.s===r2.s||r2.s===r3.s||r1.s===r3.s){
      mult=cfg.slotsPairMult;
    }
    const payout=Math.round(bet*mult);
    if(payout>0){
      casSlotWon=true;
      await casDeltaBal(payout,spinMode,"slots",true);
      casSlotMsg=(mult>=15?"🚨 JACKPOT!! ":"✨ WINNER! ")+r1.s+" "+r2.s+" "+r3.s+" ("+mult+"×) · Won "+casFmt(payout,spinMode)+"!";
      casMsgType="win";
      window.CHIF_SFX?.play(mult>=15?"slJackpot":"slWin");
    }else{
      casSlotWon=false;
      casSlotMsg=r1.s+" "+r2.s+" "+r3.s+" — No match! Try again.";
      casMsgType="lose";
      window.CHIF_SFX?.play("lose");
    }
    casRender();
  });
}

// 4) OFFLINE RIDE THE BUS (4-STAGE GAUNTLET + DEDICATED SFX)
async function casBusStart(){
  const bet=Math.min(casMaxBet(),Math.max(casMinBet(),Math.floor(casBet)));
  if(casIsBroke()||casBal()<bet){casErr=casCurr==="normal"?"Out of Free Chips — tap Refill below!":"Not enough Casino Tokens!";casRender();return}
  const ok=await casDeltaBal(-bet,casCurr,"ridethebus",false);
  if(!ok)return;
  casBus={shoe:casNewShoe(2),cards:[],stage:0,bet,curr:casCurr,phase:"play",msg:"Round 1: Red or Black?",tone:""};
  window.CHIF_SFX?.play("busBoard");
  casRender();
}
function casBusMult(stage){
  const c=casGetCfg();
  return [1,c.busM1,c.busM2,c.busM3,c.busM4][stage]||1;
}
async function casBusGuess(choice){
  if(!casBus||casBus.phase!=="play")return;
  const card=casBus.shoe.pop();
  const prev=casBus.cards;
  let won=false;
  const st=casBus.stage;
  if(st===0){
    const isRed=(card.s==="♥"||card.s==="♦");
    won=(choice==="red"&&isRed)||(choice==="black"&&!isRed);
  }else if(st===1){
    const v0=casCardRankNum(prev[0].r),v1=casCardRankNum(card.r);
    won=(choice==="higher"&&v1>v0)||(choice==="lower"&&v1<v0);
  }else if(st===2){
    const lo=Math.min(casCardRankNum(prev[0].r),casCardRankNum(prev[1].r));
    const hi=Math.max(casCardRankNum(prev[0].r),casCardRankNum(prev[1].r));
    const v2=casCardRankNum(card.r);
    won=(choice==="inside"&&v2>lo&&v2<hi)||(choice==="outside"&&(v2<lo||v2>hi));
  }else if(st===3){
    won=(choice===card.s);
  }
  casBus.cards.push(card);
  window.CHIF_SFX?.play("busFlip");
  if(!won){
    casBus.phase="lost";
    casBus.msg="💥 BUSTED on Round "+(st+1)+" ("+card.r+card.s+")! Lost "+casFmt(casBus.bet,casBus.curr)+".";
    casBus.tone="lose";
    setTimeout(()=>window.CHIF_SFX?.play("busBust"),90);
    casRender();return;
  }
  casBus.stage++;
  if(casBus.stage>=4){
    const pay=Math.round(casBus.bet*casBusMult(4));
    await casDeltaBal(pay,casBus.curr,"ridethebus",true);
    casBus.phase="won";
    casBus.msg="🚌👑 BEAT THE BUS ("+casBusMult(4)+"×)! Won "+casFmt(pay,casBus.curr)+"!";
    casBus.tone="win";
    setTimeout(()=>window.CHIF_SFX?.play("busWin"),80);
  }else{
    const prompts=["","Round 2: Higher or Lower than "+casBus.cards[0].r+"?","Round 3: Inside or Outside "+casBus.cards[0].r+" & "+casBus.cards[1].r+"?","FINAL ROUND 4: Guess the Exact Suit for "+casBusMult(4)+"×!"];
    casBus.msg="✅ Nice! ("+casBusMult(casBus.stage)+"×) · "+prompts[casBus.stage];
    casBus.tone="win";
    setTimeout(()=>window.CHIF_SFX?.play("busStep",casBus.stage),80);
  }
  casRender();
}
async function casBusCashout(){
  if(!casBus||casBus.phase!=="play"||casBus.stage<1)return;
  const pay=Math.round(casBus.bet*casBusMult(casBus.stage));
  await casDeltaBal(pay,casBus.curr,"ridethebus",true);
  casBus.phase="won";
  casBus.msg="💵 CASHED OUT at "+casBusMult(casBus.stage)+"×! Collected "+casFmt(pay,casBus.curr)+"!";
  casBus.tone="win";window.CHIF_SFX?.play("busCashout");
  casRender();
}

// 5) OFFLINE CASINO CRASH (LIVE CURVE + ESCALATING TELEMETRY AUDIO)
function casGenCrashPoint(){
  const edge=casGetCfg().crashHouseEdge||0.06;
  const r=Math.random();
  if(r<edge)return 1.00;
  const raw=(1-edge)/(1-r);
  return Math.max(1.01,Math.min(50,Math.floor(raw*100)/100));
}
async function casCrashLaunch(){
  casClearCrashInt();
  const bet=Math.min(casMaxBet(),Math.max(casMinBet(),Math.floor(casBet)));
  if(casIsBroke()||casBal()<bet){casErr=casCurr==="normal"?"Out of Free Chips — tap Refill below!":"Not enough Casino Tokens!";casRender();return}
  const ok=await casDeltaBal(-bet,casCurr,"crash",false);
  if(!ok)return;
  const crashAt=casGenCrashPoint();
  casCrash={bet,curr:casCurr,mult:1.00,crashAt,phase:"flying",cashedAt:0,startTs:Date.now(),msg:"🚀 Rocket rising! Smash CASH OUT before BOOM!",tone:""};
  casCrashLastTick=Date.now();
  window.CHIF_SFX?.play("crLaunch");
  casRender();
  casCrashInt=setInterval(()=>{
    if(!casCrash||casCrash.phase!=="flying"){casClearCrashInt();return}
    const elapsed=(Date.now()-casCrash.startTs)/1000;
    const m=Math.round(Math.pow(1.16,elapsed*3.2)*100)/100;
    if(m>=casCrash.crashAt){
      casCrash.mult=casCrash.crashAt;
      casCrash.phase="boom";
      casCrash.msg="💥 CRASHED at "+casCrash.crashAt.toFixed(2)+"×! Lost "+casFmt(casCrash.bet,casCrash.curr)+".";
      casCrash.tone="lose";
      casClearCrashInt();
      window.CHIF_SFX?.play("crBoom");
      casRender();return;
    }
    casCrash.mult=m;
    const el=document.getElementById("cas-cr-mult");
    const btn=document.getElementById("cas-cr-cashbtn");
    if(el)el.textContent=m.toFixed(2)+"×";
    if(btn)btn.textContent="💵 CASH OUT · "+casFmt(Math.round(casCrash.bet*m),casCrash.curr);
    casUpdateCrashCurve(m,false);
    const now=Date.now();
    const tickGap=Math.max(145,270-Math.min(125,Math.log2(m)*45));
    if(now-casCrashLastTick>=tickGap){
      casCrashLastTick=now;
      window.CHIF_SFX?.play("crTick",m);
    }
  },60);
}
async function casCrashCashout(){
  if(!casCrash||casCrash.phase!=="flying")return;
  casClearCrashInt();
  const m=casCrash.mult;
  const pay=Math.round(casCrash.bet*m);
  casCrash.phase="cashed";casCrash.cashedAt=m;
  await casDeltaBal(pay,casCrash.curr,"crash",true);
  casCrash.msg="💵 CASHED OUT at "+m.toFixed(2)+"×! Won "+casFmt(pay,casCrash.curr)+" (Crashed at "+casCrash.crashAt.toFixed(2)+"×)";
  casCrash.tone="win";window.CHIF_SFX?.play("crCashout");
  casRender();
}

// ============================================================================
// ONLINE MULTIPLAYER CASINO TABLES (2-8 PLAYERS · SYNCED VIA FIREBASE!)
// ============================================================================
function casOnIds(){return Object.keys(casOnPlayers).sort((a,b)=>(casOnPlayers[a]?.joined||0)-(casOnPlayers[b]?.joined||0))}
function casOnName(id){return casOnPlayers[id]?.name||"Player"}

async function casOnCreate(){
  if(casBusy)return;
  if(!H.uid){casErr="Firebase is still signing in. Wait a second and tap again.";casRender();return}
  casBusy=true;casErr="";casRender();
  try{
    const p=await getProfile();
    const code=CHIF.utils.roomCode();
    const mode=casNormMode(casCurr);
    const startStack=Math.max(10,Math.floor(+casStartStack||casGetCfg().defaultFreeStack||500));
    const meta={hostUid:H.uid,gameType:"casino",casinoGame:casGame,curr:mode,startStack};
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/bgState"),{hostUid:H.uid,game:"casino",casinoGame:casGame,curr:mode,startStack,phase:"waiting",round:0});
    casRoom=code;casHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("casino",code,true,p);
    await casOnSync(code,true);
  }catch(e){casErr=e.message||String(e)}
  finally{casBusy=false;if(casScreen==="on-create")casRender()}
}

async function casOnJoin(){
  if(casBusy)return;
  if(!H.uid){casErr="Firebase is still signing in. Wait a second and tap again.";casRender();return}
  casBusy=true;casErr="";casRender();
  try{
    const code=casJoinCode.trim().toUpperCase();
    if(code.length<6)throw Error("Enter the 7-character room code.");
    const p=await getProfile();
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="casino")throw Error("That Casino room was not found.");
    const stSnap=await get(ref(db,"rooms/"+code+"/bgState"));
    const st=stSnap.val()||{};
    if(st.phase==="closed")throw Error("That Casino table has closed.");
    casRoom=code;casHost=(m.val()?.hostUid===H.uid);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("casino",code,casHost,p);
    await casOnSync(code,casHost);
  }catch(e){casErr=e.message||String(e)}
  finally{casBusy=false;if(casScreen==="on-join")casRender()}
}

async function casOnLeave(){
  const wasHost=casHost,rCode=casRoom;
  clearSession();stopPresence();casStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/bgState"),{phase:"closed"});
      else await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  casScreen="hub";casRender();
}

var casLastPaidRoundKey="";
async function casOnFinishSettleRewards(st){
  if(!st||!st.settleKey||st.settleKey===casLastPaidRoundKey)return;
  casLastPaidRoundKey=st.settleKey;
  const mySeat=st.seats?.[H.uid];
  const g=st.casinoGame;
  if(mySeat&&mySeat.payout>0){
    if(casNormMode(st.curr)==="tokens"){
      await casDeltaBal(mySeat.payout,"tokens",g,mySeat.payout>(mySeat.bet||0));
    }
    if(g==="slots")window.CHIF_SFX?.play(mySeat.payout>=mySeat.bet*15?"slJackpot":"slWin");
    else if(g==="crash")window.CHIF_SFX?.play("crCashout");
    else if(g==="ridethebus")window.CHIF_SFX?.play("busWin");
    else window.CHIF_SFX?.play("win");
  }else if(mySeat&&mySeat.bet>0){
    if(g==="ridethebus")window.CHIF_SFX?.play("busBust");
    else if(g==="crash")window.CHIF_SFX?.play("crBoom");
    else window.CHIF_SFX?.play("lose");
  }
}

async function casOnSync(code,isHost){
  casStopOnline();
  casRoom=code;casHost=isHost;casSyncErr=false;casErr="";
  casScreen="on-lobby";casRender();
  const onErr=err=>{casSyncErr=true;casErr="Connection paused — reconnecting…";casRender();console.warn("CAS sync:",err)};

  casUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="casino"){casOpenHub();return}
    casMeta=s.val()||{};
    casGame=casMeta.casinoGame||casGame;
    casCurr=casNormMode(casMeta.curr||"normal");
    if(casMeta.startStack)casStartStack=Math.max(10,Math.floor(+casMeta.startStack||500));
    if(casScreen==="on-lobby")casRender();
  },onErr));

  casUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    casOnPlayers=chifActivePlayersMap(s.val());
    if(casScreen==="on-lobby"||casScreen==="on-play")casRender();
  },onErr));

  casUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),async s=>{
    if(!s.exists())return;
    const prevPhase=casOnState.phase||"";
    const st=s.val()||{};
    if(st.phase==="closed"){
      clearSession();stopPresence();casStopAll();
      casScreen="hub";casErr="The host closed the Casino table.";casRender();return;
    }
    casOnState=st;
    casGame=st.casinoGame||casMeta.casinoGame||casGame;
    casCurr=casNormMode(st.curr||casMeta.curr||"normal");
    if(st.startStack)casStartStack=Math.max(10,Math.floor(+st.startStack||500));
    if(st.phase==="waiting"){casClearAnims();casScreen="on-lobby";casRender();return}
    casScreen="on-play";

    if(st.phase==="playing"&&prevPhase!=="playing"&&st.casinoGame==="blackjack"){
      window.CHIF_SFX?.play("cardDeal");
    }

    // Trigger cinematic client-side animations for Online Roulette, Slots & Crash on settle!
    if(st.phase==="settled"&&st.settleKey&&st.settleKey!==casOnAnimKey){
      casOnAnimKey=st.settleKey;
      const g=st.casinoGame;
      if(g==="roulette"&&st.winNum!==null&&st.winNum!==undefined){
        casOnAnimBusy=true;casRlSpinning=true;casRender();
        casRunRouletteAnim(st.winNum,async()=>{
          casRlSpinning=false;casOnAnimBusy=false;casRlLastNum=st.winNum;
          await casOnFinishSettleRewards(st);
          casRender();
        });
        return;
      }
      if(g==="slots"&&st.seats?.[H.uid]?.reels?.length===3){
        casOnAnimBusy=true;casSlotSpinning=true;casRender();
        casRunSlotsAnim(st.seats[H.uid].reels,async()=>{
          casSlotSpinning=false;casOnAnimBusy=false;
          await casOnFinishSettleRewards(st);
          casRender();
        });
        return;
      }
      if(g==="crash"&&st.crashAt){
        casClearCrashInt();
        casOnAnimBusy=true;casRender();
        const target=Math.max(1.00,+st.crashAt||1.00);
        const startTs=Date.now();
        const dur=Math.min(2600,Math.max(700,Math.log2(target+0.35)*950));
        let lastT=Date.now();
        window.CHIF_SFX?.play("crLaunch");
        casOnCrashInt=setInterval(async()=>{
          const p=Math.min(1,(Date.now()-startTs)/dur);
          const curM=p>=1?target:(1+(target-1)*Math.pow(p,1.65));
          const el=document.getElementById("cas-cr-mult");
          if(el)el.textContent=curM.toFixed(2)+"×";
          casUpdateCrashCurve(curM,p>=1);
          if(p<1&&(Date.now()-lastT)>175){lastT=Date.now();window.CHIF_SFX?.play("crTick",curM)}
          if(p>=1){
            casClearCrashInt();
            casOnAnimBusy=false;
            window.CHIF_SFX?.play("crBoom");
            await casOnFinishSettleRewards(st);
            casRender();
          }
        },55);
        return;
      }
      if(g==="ridethebus")window.CHIF_SFX?.play("busFlip");
      await casOnFinishSettleRewards(st);
    }
    casRender();
  },onErr));

  if(isHost){
    casUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
      const act=s.val();
      if(act&&act.seq&&!casProcessedActs.has(act.seq))casHostProcess(act);
    },onErr));
  }
}

async function casOnSend(payload){
  if(!casRoom)return;
  const seq=Date.now()+"_"+Math.random().toString(36).slice(2,6);
  const act={...payload,uid:H.uid,seq,ts:Date.now()};
  if(casHost){await casHostProcess(act);return}
  await set(casR("bgAction"),act);
}

async function casHostOpenRound(nextGame,resetStacks=false){
  if(!casHost||!casRoom)return;
  const g=nextGame||casMeta.casinoGame||casGame;
  const curr=casNormMode(casMeta.curr||casCurr||"normal");
  const startStack=Math.max(10,Math.floor(+casMeta.startStack||+casStartStack||500));
  const ids=casOnIds();
  const prevSeats=(resetStacks||casOnState?.phase==="waiting"||casOnState?.curr!==curr)?{}:(casOnState?.seats||{});
  const seats={};
  ids.forEach(id=>{
    if(curr==="normal"){
      const curStack=typeof prevSeats[id]?.stack==="number"?Math.max(0,Math.floor(prevSeats[id].stack)):startStack;
      seats[id]={id,name:casOnName(id),photo:casOnPlayers[id]?.photo||"",stack:curStack,bet:0,pick:"",hand:[],reels:[],status:curStack<1?"busted":"betting",payout:0,result:"",busted:curStack<1};
    }else{
      const wasBroke=Boolean(prevSeats[id]?.busted);
      seats[id]={id,name:casOnName(id),photo:casOnPlayers[id]?.photo||"",bet:0,pick:"",hand:[],reels:[],status:wasBroke?"busted":"betting",payout:0,result:"",busted:wasBroke};
    }
  });
  await remove(casR("bgAction"));
  await set(casR("bgState"),{
    hostUid:H.uid,game:"casino",casinoGame:g,curr,startStack,
    round:resetStacks?1:((+casOnState?.round||0)+1),phase:"betting",
    seats,dealerHand:[],winNum:null,crashAt:null,busCards:[],busStage:0,
    log:(curr==="normal"?"🍃 Chill Table (Free Chips) — Place your bets for ":"🎟️ Token Gambling — Place your Casino Token bets for ")+CAS_GAME_META[g].name+"!",
    settleKey:""
  });
}

async function casOnPlaceBet(extra){
  const st=casOnState;
  if(!st||st.phase!=="betting")return;
  const mode=casNormMode(st.curr);
  const mySeat=st.seats?.[H.uid];
  if(mode==="normal"){
    const myStack=typeof mySeat?.stack==="number"?mySeat.stack:casBal("normal");
    if(myStack<1){casErr="🍃 You're out of Free Chips this session! Ask the host to Reset Stacks.";casRender();return}
    const bet=Math.min(myStack,Math.max(1,Math.floor(casBet)));
    window.CHIF_SFX?.play("chip");
    await casOnSend({type:"bet",bet,pick:extra||""});
    return;
  }
  if(mySeat?.busted||casIsBroke("tokens")){casErr="🚫 Out of Casino Tokens! Exchange Chifchaf Coins at the Cage.";casRender();return}
  const bet=Math.min(casMaxBet("tokens"),Math.max(casMinBet("tokens"),Math.floor(casBet)));
  if(casBal("tokens")<bet){casErr="Not enough Casino Tokens!";casRender();return}
  const ok=await casDeltaBal(-bet,"tokens",st.casinoGame,false);
  if(!ok)return;
  window.CHIF_SFX?.play("chip");
  await casOnSend({type:"bet",bet,pick:extra||"",brokeAfter:casBal("tokens")<casMinBet("tokens")});
}

function casCreditOnlineNormalSeat(st,seat){
  if(casNormMode(st.curr)==="normal"&&typeof seat.stack==="number"&&seat.payout>0){
    seat.stack=Math.floor(seat.stack+seat.payout);
  }
}

async function casHostProcess(act){
  if(!casHost||!casRoom||!act?.seq||casProcessedActs.has(act.seq))return;
  if(casHostBusy){setTimeout(()=>casHostProcess(act),120);return}
  casHostBusy=true;casProcessedActs.add(act.seq);
  try{
    const st=JSON.parse(JSON.stringify(casOnState||{}));
    const seats=st.seats||{};
    const cfg=casGetCfg();
    const s=seats[act.uid];
    const mode=casNormMode(st.curr);

    if(act.type==="bet"&&st.phase==="betting"&&s&&s.status==="betting"){
      let b=Math.max(1,Math.floor(+act.bet||0));
      if(mode==="normal"){
        const curStack=typeof s.stack==="number"?s.stack:(+st.startStack||500);
        b=Math.min(curStack,b);
        if(b<1)return;
        s.stack=Math.max(0,curStack-b);
      }
      s.bet=b;s.pick=String(act.pick||"");s.status="ready";
      st.log="💰 "+s.name+" locked in "+casFmt(s.bet,mode)+(s.pick?(" on "+s.pick.toUpperCase()):"")+"!";
      await set(casR("bgState"),st);return;
    }

    if(act.type==="start-round"&&st.phase==="betting"&&act.uid===st.hostUid){
      const readyIds=Object.keys(seats).filter(id=>seats[id].status==="ready"&&seats[id].bet>0);
      if(!readyIds.length)return;
      const g=st.casinoGame;

      if(g==="blackjack"){
        const shoe=casNewShoe(4);
        st.dealerHand=[shoe.pop(),shoe.pop()];
        readyIds.forEach(id=>{
          seats[id].hand=[shoe.pop(),shoe.pop()];
          seats[id].status=casBjVal(seats[id].hand)===21?"stood":"playing";
        });
        st.shoe=shoe;st.phase="playing";
        st.log="🃏 Cards dealt! Every player Hit or Stand vs the Dealer!";
        const stillPlaying=readyIds.some(id=>seats[id].status==="playing");
        if(!stillPlaying)await casHostSettleOnlineBj(st,cfg);
        else await set(casR("bgState"),st);
        return;
      }

      if(g==="roulette"){
        const winNum=CAS_WHEEL_ORDER[Math.floor(Math.random()*37)];
        st.winNum=winNum;
        const colLbl=winNum===0?"GREEN 0":(CAS_RED_NUMS.has(winNum)?"RED "+winNum:"BLACK "+winNum);
        readyIds.forEach(id=>{
          const p=seats[id],pk=p.pick||"red";
          let mult=0;
          if(pk==="red"&&CAS_RED_NUMS.has(winNum))mult=cfg.rlEvenMult;
          else if(pk==="black"&&winNum!==0&&!CAS_RED_NUMS.has(winNum))mult=cfg.rlEvenMult;
          else if(pk==="even"&&winNum!==0&&winNum%2===0)mult=cfg.rlEvenMult;
          else if(pk==="odd"&&winNum%2===1)mult=cfg.rlEvenMult;
          else if(pk==="d1"&&winNum>=1&&winNum<=12)mult=cfg.rlDozenMult;
          else if(pk==="d2"&&winNum>=13&&winNum<=24)mult=cfg.rlDozenMult;
          else if(pk==="d3"&&winNum>=25&&winNum<=36)mult=cfg.rlDozenMult;
          else if(pk==="zero"&&winNum===0)mult=cfg.rlStraightMult;
          p.payout=Math.round(p.bet*mult);
          casCreditOnlineNormalSeat(st,p);
          p.result=p.payout>0?("WON "+casFmt(p.payout,mode)):"Lost";
          p.status="done";
        });
        st.phase="settled";st.settleKey=act.seq;
        st.log="🎡 Ball settled in "+colLbl+"!";
        await set(casR("bgState"),st);return;
      }

      if(g==="slots"){
        readyIds.forEach(id=>{
          const p=seats[id];
          const r1=casRollSlotSym(),r2=casRollSlotSym(),r3=casRollSlotSym();
          p.reels=[r1.s,r2.s,r3.s];
          let mult=0;
          if(r1.s===r2.s&&r2.s===r3.s)mult=(r1.s==="7️⃣"||r1.s==="👑")?cfg.slotsJackpotMult:r1.m3;
          else if(r1.s===r2.s||r2.s===r3.s||r1.s===r3.s)mult=cfg.slotsPairMult;
          p.payout=Math.round(p.bet*mult);
          casCreditOnlineNormalSeat(st,p);
          p.result=p.payout>0?(mult+"× · +"+casFmt(p.payout,mode)):"No match";
          p.status="done";
        });
        st.phase="settled";st.settleKey=act.seq;
        st.log="🎰 Neon Slot Battle Complete! Check everyone’s reels!";
        await set(casR("bgState"),st);return;
      }

      if(g==="ridethebus"){
        const shoe=casNewShoe(2);
        const c1=shoe.pop(),c2=shoe.pop(),c3=shoe.pop(),c4=shoe.pop();
        st.busCards=[c1,c2,c3,c4];
        const isRed=(c1.s==="♥"||c1.s==="♦");
        const hi=casCardRankNum(c2.r)>casCardRankNum(c1.r);
        readyIds.forEach(id=>{
          const p=seats[id],pk=p.pick||"red";
          const hit=(pk==="red"&&isRed)||(pk==="black"&&!isRed)||(pk==="higher"&&hi)||(pk==="lower"&&!hi);
          const mult=(pk==="red"||pk==="black")?cfg.busM1:cfg.busM2;
          p.payout=hit?Math.round(p.bet*mult):0;
          casCreditOnlineNormalSeat(st,p);
          p.result=hit?("SURVIVED "+mult+"×!"):("Busted ("+c1.r+c1.s+")");
          p.status="done";
        });
        st.phase="settled";st.settleKey=act.seq;
        st.log="🚌 Bus Cards Revealed: "+c1.r+c1.s+" → "+c2.r+c2.s+"!";
        await set(casR("bgState"),st);return;
      }

      if(g==="crash"){
        const crashAt=casGenCrashPoint();
        st.crashAt=crashAt;
        readyIds.forEach(id=>{
          const p=seats[id];
          const target=Math.max(1.1,+p.pick||2.0);
          const hit=(crashAt>=target);
          p.payout=hit?Math.round(p.bet*target):0;
          casCreditOnlineNormalSeat(st,p);
          p.result=hit?("Cashed @ "+target.toFixed(2)+"×!"):("💥 Boom @ "+crashAt.toFixed(2)+"×");
          p.status="done";
        });
        st.phase="settled";st.settleKey=act.seq;
        st.log="🚀 Rocket crashed at "+crashAt.toFixed(2)+"×!";
        await set(casR("bgState"),st);return;
      }
    }

    if(act.type==="bj-hit"&&st.phase==="playing"&&st.casinoGame==="blackjack"&&s&&s.status==="playing"){
      const shoe=Array.isArray(st.shoe)?st.shoe:casNewShoe(2);
      s.hand.push(shoe.pop());
      st.shoe=shoe;
      if(casBjVal(s.hand)>=21)s.status="stood";
      const anyLeft=Object.values(seats).some(x=>x.status==="playing");
      if(!anyLeft)await casHostSettleOnlineBj(st,cfg);
      else await set(casR("bgState"),st);
      return;
    }

    if(act.type==="bj-stand"&&st.phase==="playing"&&st.casinoGame==="blackjack"&&s&&s.status==="playing"){
      s.status="stood";
      const anyLeft=Object.values(seats).some(x=>x.status==="playing");
      if(!anyLeft)await casHostSettleOnlineBj(st,cfg);
      else await set(casR("bgState"),st);
      return;
    }
  }finally{casHostBusy=false}
}

async function casHostSettleOnlineBj(st,cfg){
  const shoe=Array.isArray(st.shoe)?st.shoe:casNewShoe(2);
  const mode=casNormMode(st.curr);
  while(casBjVal(st.dealerHand)<17)st.dealerHand.push(shoe.pop());
  const dv=casBjVal(st.dealerHand);
  Object.values(st.seats||{}).forEach(p=>{
    if(p.bet<=0||p.status==="busted")return;
    const pv=casBjVal(p.hand);
    const nat=(p.hand.length===2&&pv===21&&dv!==21);
    if(pv>21){p.payout=0;p.result="BUST ("+pv+")"}
    else if(nat){p.payout=Math.round(p.bet*cfg.bjNatMult);p.result="BLACKJACK! +"+casFmt(p.payout,mode)}
    else if(dv>21||pv>dv){p.payout=Math.round(p.bet*2);p.result="WIN ("+pv+") +"+casFmt(p.payout,mode)}
    else if(pv===dv){p.payout=p.bet;p.result="PUSH ("+pv+")"}
    else{p.payout=0;p.result="Lost ("+pv+" vs "+dv+")"}
    casCreditOnlineNormalSeat(st,p);
    p.status="done";
  });
  st.phase="settled";
  st.settleKey="bj_"+Date.now()+"_"+Math.random().toString(36).slice(2,5);
  st.log="🏦 Dealer finished with "+dv+"! Round settled!";
  await set(casR("bgState"),st);
}

// ============================================================================
// CASINO UI RENDERERS (HUB, EXCHANGE CAGE, MISSIONS, 5 GAMES OFFLINE & ONLINE)
// ============================================================================
function casWalletBarHtml(){
  const cfg=casGetCfg();
  const tok=casTokens(),cn=casCoins();
  const inNormalTable=(casNormMode(casCurr)==="normal"&&(casScreen==="offline"||casScreen==="on-play"));
  if(inNormalTable){
    const free=casBal("normal");
    return '<div class="cas-wallet">'
      +'<div class="cas-wcard free'+(free<1?' broke':'')+'"><span class="cas-wcard-ico">🍃</span><div class="cas-wcard-copy"><small>Free Chips (Chill)</small><b>'+free.toLocaleString()+'</b></div></div>'
      +'<div class="cas-wcard safe"><span class="cas-wcard-ico">🛡️</span><div class="cas-wcard-copy"><small>Real Tokens Safe</small><b>'+tok.toLocaleString()+' 🎟️</b></div></div>'
    +'</div>';
  }
  const tokBroke=(casCurr==="tokens"&&cfg.noRebuy&&tok<cfg.minBetTok&&(casScreen==="offline"||casScreen==="on-play"));
  return '<div class="cas-wallet">'
    +'<div class="cas-wcard'+(tokBroke?' broke':'')+'"><span class="cas-wcard-ico">🎟️</span><div class="cas-wcard-copy"><small>Casino Tokens</small><b>'+tok.toLocaleString()+'</b></div></div>'
    +'<div class="cas-wcard coins"><span class="cas-wcard-ico" style="display:grid;place-items:center">'+casCoinIco(28)+'</span><div class="cas-wcard-copy"><small>Chifchaf Coins</small><b>'+cn+'</b></div></div>'
  +'</div>';
}

function casCurrencyToggleHtml(locked=false){
  const m=casNormMode(casCurr);
  return '<div class="cas-curr-toggle">'
    +'<button type="button" class="cas-curr-btn'+(m==="normal"?' on-tok':'')+'" data-cas="set-curr" data-v="normal" '+(locked?'disabled':'')+'>🍃 Normal Mode</button>'
    +'<button type="button" class="cas-curr-btn'+(m==="tokens"?' on-coin':'')+'" data-cas="set-curr" data-v="tokens" '+(locked?'disabled':'')+'>🎟️ Token Gambling</button>'
  +'</div>';
}

function casStartStackPickerHtml(isOnline=false){
  const cur=Math.max(10,Math.floor(+(isOnline?(casMeta.startStack||casStartStack):casStartStack)||500));
  const act=isOnline?"on-set-stack":"set-stack";
  return '<div class="cas-stack-box">'
    +'<h4><span>🍃 Starting Free Chips</span><span>'+cur.toLocaleString()+' 🍃</span></h4>'
    +'<div class="chips">'
      +CAS_STACK_PRESETS.map(v=>'<button type="button" class="chip'+(cur===v?' on':'')+'" style="padding:6px 11px;font-size:13px" data-cas="'+act+'" data-v="'+v+'">'+v.toLocaleString()+'</button>').join("")
    +'</div>'
    +'<div class="row" style="margin:2px 0 0"><small style="color:#a7f3d0;font-size:11.5px;flex:1">No real coins on the line — every session starts fresh with this stack!</small>'
      +'<input type="number" min="10" max="100000" step="50" data-cas-stack-inp="'+(isOnline?'on':'off')+'" value="'+cur+'" style="max-width:96px;min-height:36px;padding:5px 8px;text-align:center;font-weight:900;font-size:14px">'
    +'</div>'
  +'</div>';
}

function casBetSelectorHtml(disabled=false){
  const m=casNormMode(casCurr);
  const isNormal=(m==="normal");
  const minB=casMinBet(m),maxB=casMaxBet(m),bal=casBal(m);
  if(casIsBroke(m)){
    if(isNormal){
      return '<div class="cas-broke-banner" style="background:linear-gradient(145deg,#0d3b2c,#071a16);border-color:#34d399">'
        +'<b style="color:#6ee7b7">🍃 Out of Free Chips!</b>'
        +'<small style="color:#d1fae5">Zero real coins lost — this is stress-free Normal Mode.</small>'
        +(!casRoom?'<button type="button" class="cas-btn-green" style="margin-top:9px;min-height:42px;font-size:14px" data-cas="reset-free">🔄 Refill '+casStartStack.toLocaleString()+' Free Chips</button>':'<small style="margin-top:5px;color:#fde68a">Ask the Host to tap 🔄 Reset All Free Stacks!</small>')
      +'</div>';
    }
    return '<div class="cas-broke-banner"><b>🎟️ NEED CASINO TOKENS TO GAMBLE</b><small>'
      +(casCoins()>=1?'Exchange your Chifchaf Coins for Casino Tokens at the Exchange Cage to play Token Gambling!':'You have 0 Casino Tokens and 0 Chifchaf Coins. Win party games or play chill Normal Mode!')
      +'</small>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px">'
        +'<button type="button" class="cas-btn-gold" style="min-height:42px;font-size:13.5px" data-cas="go-cage">💱 Exchange Cage</button>'
        +(!casRoom?'<button type="button" class="cas-btn-green" style="min-height:42px;font-size:13.5px" data-cas="set-curr" data-v="normal">🍃 Free Mode</button>':'<button type="button" class="cas-btn-dark" style="min-height:42px;font-size:13.5px" data-cas="on-leave">Leave Table</button>')
      +'</div>'
    +'</div>';
  }
  const presets=isNormal
    ?(casStartStack<=250?[5,10,25,50,100]:(casStartStack>=2500?[25,50,100,250,500]:[10,25,50,100,250]))
    :[10,25,50,100,250];
  const curBet=Math.min(bal,Math.min(maxB,Math.max(minB,Math.floor(casBet))));
  if(curBet!==casBet)casBet=curBet;
  return '<div class="cas-bet-bar">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:900;color:'+(isNormal?'#6ee7b7':'#fde68a')+'">'
      +'<span>Wager ('+(isNormal?'Free Chips · No Stakes':'Casino Tokens · Real Stakes')+')</span>'
      +'<span>Selected: '+casFmt(casBet,m)+'</span>'
    +'</div>'
    +'<div class="cas-chips-row">'+presets.map((v,idx)=>{
      const valid=(v>=minB&&v<=maxB&&v<=bal);
      return '<button type="button" class="cas-chip-btn c'+(idx+1)+(casBet===v?' on':'')+'" data-cas="set-bet" data-v="'+v+'" '+((disabled||!valid)?'disabled':'')+'>'+v+'</button>';
    }).join("")
    +'<button type="button" class="cas-chip-btn c5" data-cas="set-bet" data-v="'+Math.min(maxB,bal)+'" '+(disabled?'disabled':'')+'>ALL-IN</button>'
    +'</div></div>';
}

function casRlWheelSvg(highlightNum=null){
  const seg=360/37;
  let paths="";
  CAS_WHEEL_ORDER.forEach((n,i)=>{
    const a1=(i*seg-90)*Math.PI/180,a2=((i+1)*seg-90)*Math.PI/180;
    const x1=100+97*Math.cos(a1),y1=100+97*Math.sin(a1);
    const x2=100+97*Math.cos(a2),y2=100+97*Math.sin(a2);
    const isHit=(highlightNum!==null&&highlightNum===n);
    const fill=n===0?"#16a34a":(CAS_RED_NUMS.has(n)?"#dc2626":"#0f172a");
    const am=((i+0.5)*seg-90)*Math.PI/180;
    const tx=100+84*Math.cos(am),ty=100+84*Math.sin(am);
    paths+='<path d="M100,100 L'+x1.toFixed(1)+','+y1.toFixed(1)+' A97,97 0 0,1 '+x2.toFixed(1)+','+y2.toFixed(1)+' Z" fill="'+fill+'" stroke="'+(isHit?'#fef08a':'#d97706')+'" stroke-width="'+(isHit?'1.8':'0.85')+'"/>'
      +(isHit?'<path d="M100,100 L'+x1.toFixed(1)+','+y1.toFixed(1)+' A97,97 0 0,1 '+x2.toFixed(1)+','+y2.toFixed(1)+' Z" fill="rgba(253,224,71,.34)"/>':'')
      +'<text x="'+tx.toFixed(1)+'" y="'+ty.toFixed(1)+'" fill="#fff" font-size="6.4" font-weight="900" text-anchor="middle" dominant-baseline="central" transform="rotate('+((i+0.5)*seg).toFixed(1)+' '+tx.toFixed(1)+' '+ty.toFixed(1)+')">'+n+'</text>';
  });
  return '<svg viewBox="0 0 200 200">'
    +paths
    +'<circle cx="100" cy="100" r="71" fill="none" stroke="#fde047" stroke-width="1.4" stroke-opacity=".85"/>'
    +'<circle cx="100" cy="100" r="57" fill="#064e3b" stroke="#facc15" stroke-width="2.2"/>'
    +'<circle cx="100" cy="100" r="51" fill="none" stroke="rgba(253,224,71,.35)" stroke-width="1.2" stroke-dasharray="4 3"/>'
    +'<g stroke="#fde047" stroke-width="3.2" stroke-linecap="round" opacity=".78"><line x1="100" y1="54" x2="100" y2="146"/><line x1="54" y1="100" x2="146" y2="100"/></g>'
  +'</svg>';
}

function casRlStageHtml(lastNum,isSpinning){
  const colCls=lastNum===null?"":(" is-"+casRlColor(lastNum));
  const defs=Array.from({length:8},(_,i)=>{
    const ang=i*45;
    return '<i class="cas-rl-def" style="transform:translate(-50%,-50%) rotate('+ang+'deg) translateY(-120px) rotate(45deg)"></i>';
  }).join("");
  let ballStyle='opacity:0';
  if(casRlBallVisible&&!isSpinning){
    const rPx=(casRlBallRad/100)*260;
    const rad=casRlBallAngle*Math.PI/180;
    ballStyle='opacity:1;transform:translate3d('+(rPx*Math.cos(rad)).toFixed(1)+'px,'+(rPx*Math.sin(rad)).toFixed(1)+'px,0)';
  }
  return '<div class="cas-rl-stage" id="cas-rl-stage">'
    +'<div class="cas-rl-bowl">'
      +'<div class="cas-rl-track"></div>'
      +'<div class="cas-rl-deflectors">'+defs+'</div>'
      +'<div class="cas-rl-rotor" id="cas-rl-rotor" style="transform:rotate('+casRlAngle.toFixed(2)+'deg)">'+casRlWheelSvg(isSpinning?null:lastNum)+'</div>'
      +'<div class="cas-rl-ball-layer"><div class="cas-rl-ball'+(!isSpinning&&casRlBallVisible?' settled':'')+'" id="cas-rl-ball" style="'+ballStyle+'"></div></div>'
      +'<div class="cas-rl-hub'+colCls+(!isSpinning&&lastNum!==null?' pop':'')+'"><small>'+(isSpinning?'SPIN':'RESULT')+'</small><span>'+(isSpinning?'•••':(lastNum===null?'—':lastNum))+'</span></div>'
    +'</div>'
  +'</div>';
}

function casSlotsCabinetHtml(reels,isSpinning,isWon,cfg){
  const bulbs=Array.from({length:11},()=>'<i class="cas-sl-bulb"></i>').join("");
  return '<div class="cas-slots-frame'+(isSpinning?' spinning':'')+(isWon&&!isSpinning?' win-flash':'')+'">'
    +'<div class="cas-sl-lights">'+bulbs+'</div>'
    +'<div class="cas-reels-wrap">'
      +'<div class="cas-payline"></div>'
      +'<div class="cas-reels">'
        +[0,1,2].map(i=>{
          const sym=reels[i]||"7️⃣";
          const restSyms=[casSlotNeighbor(sym,-1),sym,casSlotNeighbor(sym,1)];
          return '<div class="cas-reel-win'+(isWon&&!isSpinning?' won-reel':'')+'" id="cas-sl-win-'+i+'">'
            +'<div class="cas-reel-strip" id="cas-sl-strip-'+i+'">'+casBuildReelStripHtml(restSyms)+'</div>'
          +'</div>';
        }).join("")
      +'</div>'
    +'</div>'
    +'<div class="cas-paytable"><span>👑/7️⃣ ×3 = '+cfg.slotsJackpotMult+'×</span><span>💎 ×3 = 20×</span><span>🍀 ×3 = 14×</span><span>🔔 ×3 = 10×</span><span>Any Pair = '+cfg.slotsPairMult+'×</span></div>'
  +'</div>';
}

function casCrashScreenHtml(mult,isFly,isBoom,subTxt){
  const prog=Math.min(1,Math.log(Math.max(1,mult))/Math.log(12));
  const xEnd=18+prog*264;
  const yEnd=128-Math.pow(prog,1.15)*104;
  const cx=18+(xEnd-18)*0.62;
  const cy=128-(128-yEnd)*0.16;
  const d="M 18 128 Q "+cx.toFixed(1)+" "+cy.toFixed(1)+" "+xEnd.toFixed(1)+" "+yEnd.toFixed(1);
  return '<div class="cas-crash-screen'+(isBoom?' boom':'')+'">'
    +'<svg class="cas-crash-svg" viewBox="0 0 300 140" preserveAspectRatio="none">'
      +'<path id="cas-cr-area" d="'+d+' L '+xEnd.toFixed(1)+' 128 Z" fill="'+(isBoom?'rgba(239,68,68,.2)':'rgba(74,222,128,.16)')+'"/>'
      +'<path id="cas-cr-path" d="'+d+'" fill="none" stroke="'+(isBoom?'#ef4444':(mult>=3?'#fde047':'#4ade80'))+'" stroke-width="3.5" stroke-linecap="round"/>'
    +'</svg>'
    +'<div class="cas-crash-rocket" id="cas-cr-rocket">'+(isBoom?'💥':'🚀')+'</div>'
    +'<div class="cas-crash-mult" id="cas-cr-mult">'+mult.toFixed(2)+'×</div>'
    +'<small style="position:relative;z-index:2;color:#cbd5e1;font-weight:850">'+bgEsc(subTxt)+'</small>'
  +'</div>';
}

function casHubGamesHtml(){
  return '<div class="nvh-grid">'+admRenderHubButtonsHtml("casino","casino")+'</div>';
}

function casExchangeHtml(){
  const cfg=casGetCfg();
  const coins=casCoins(),toks=casTokens();
  const maxCash=Math.floor(toks/cfg.tokensToCoinCost);
  return '<div class="cas-ex-box">'
    +'<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px;color:#fde047">💱 Buy Casino Tokens</b><span class="chip on" style="padding:3px 9px;font-size:11px;display:inline-flex;align-items:center;gap:4px">1 '+casCoinIco(14)+' = '+cfg.tokensPerCoin+' 🎟️</span></div>'
    +'<p class="idg-small" style="margin:0">Exchange your Chifchaf Coins into Casino Tokens to play <b>🎟️ Token Gambling</b> tables &amp; complete Missions.</p>'
    +'<div class="chips">'+[1,2,5,10].map(n=>'<button type="button" class="chip'+(casExAmt===n?' on':'')+'" style="display:inline-flex;align-items:center;gap:4px" data-cas="ex-amt" data-v="'+n+'" '+(coins<n?'disabled':'')+'>'+n+' '+casCoinIco(15)+' → '+(n*cfg.tokensPerCoin)+' 🎟️</button>').join("")+'</div>'
    +'<button type="button" class="cas-btn-gold" data-cas="ex-buy" '+(coins<casExAmt?'disabled':'')+'>💱 Exchange '+casExAmt+' '+casCoinIco(18)+' for '+(casExAmt*cfg.tokensPerCoin).toLocaleString()+' 🎟️</button>'
  +'</div>'
  +'<div class="cas-ex-box" style="margin-top:10px;border-color:rgba(74,222,128,.45)">'
    +'<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px;color:#86efac">🏦 Cash Out Tokens → Coins</b><span class="chip" style="padding:3px 9px;font-size:11px;display:inline-flex;align-items:center;gap:4px">'+cfg.tokensToCoinCost+' 🎟️ = 1 '+casCoinIco(14)+'</span></div>'
    +(cfg.allowCashout
      ?('<p class="idg-small" style="margin:0">Turn your Token Gambling winnings back into real Chifchaf Coins! Available to cash out: <b class="cc-coin-in">'+maxCash+' '+casCoinIco(14)+'</b>.</p>'
        +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
          +'<button type="button" class="cas-btn-green" data-cas="ex-cash" data-v="1" '+(maxCash<1?'disabled':'')+'>Cash Out 1 '+casCoinIco(16)+' ('+cfg.tokensToCoinCost+' 🎟️)</button>'
          +'<button type="button" class="cas-btn-green" data-cas="ex-cash" data-v="'+Math.min(5,maxCash)+'" '+(maxCash<2?'disabled':'')+'>Cash Out '+Math.min(5,maxCash)+' '+casCoinIco(16)+'</button>'
        +'</div>')
      :'<p class="idg-small" style="margin:0;color:#fca5a5">Cash-out is currently disabled by Admin. Complete Casino Missions to earn Coins!</p>')
  +'</div>';
}

function casMissionsHtml(){
  const cfg=casGetCfg();
  const modeLbl={any:"Any Casino Game",blackjack:"Blackjack",roulette:"Roulette",slots:"Neon Slots",ridethebus:"Ride the Bus",crash:"Casino Crash"};
  return '<div style="display:grid;gap:9px">'
    +'<div class="cas-banner" style="font-size:12.5px">🎯 Win Casino Tokens in <b>🎟️ Token Gambling</b> mode to unlock bonus <b class="cc-coin-in">'+casCoinIco(15)+' Chifchaf Coins</b>! (Free Normal Mode is for stress-free fun.)</div>'
    +cfg.missions.map(m=>{
      const pr=casMissionProgress(m);
      const pct=Math.min(100,Math.round((pr.cur/Math.max(1,m.target))*100));
      return '<div class="cas-mission-card'+(pr.canClaim?' ready':(pr.done?' done':''))+'">'
        +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">'
          +'<div><b style="font-size:15px;color:#fff">'+bgEsc(m.title)+(m.repeatable?' ♻️':'')+'</b><small style="display:block;color:#a7f3d0;font-size:11.5px">Win '+m.target.toLocaleString()+' 🎟️ in '+(modeLbl[m.mode]||m.mode)+'</small></div>'
          +'<span class="chip on" style="padding:4px 10px;font-size:12px;white-space:nowrap;display:inline-flex;align-items:center;gap:4px">+'+m.reward+' '+casCoinIco(15)+'</span>'
        +'</div>'
        +'<div class="cas-mbar"><i style="width:'+pct+'%"></i></div>'
        +'<div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#cbd5e1">'
          +'<span>'+pr.cur.toLocaleString()+' / '+m.target.toLocaleString()+' 🎟️'+(pr.claimedCount?' · Claimed ×'+pr.claimedCount:'')+'</span>'
          +(pr.canClaim?'<button type="button" class="cas-btn-gold" style="width:auto;min-height:34px;padding:5px 12px;font-size:12.5px" data-cas="claim-m" data-v="'+bgEsc(m.id)+'">🎁 Claim +'+m.reward+' '+casCoinIco(15)+'</button>'
            :(pr.done?'<span style="color:#4ade80;font-weight:950">✓ COMPLETED</span>':'<span>'+pct+'%</span>'))
        +'</div>'
      +'</div>';
    }).join("")
  +'</div>';
}

function casOfflinePlayHtml(){
  const cfg=casGetCfg();
  const modePill=casCurr==="normal"
    ?'<div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:900;color:#6ee7b7"><span>🍃 CHILL NORMAL MODE · NO REAL STAKES</span><button type="button" class="chip" style="padding:3px 9px;font-size:11px;border-color:#34d399;color:#6ee7b7" data-cas="reset-free">🔄 Reset ('+casStartStack.toLocaleString()+')</button></div>'
    :'<div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:900;color:#fde047"><span>🎟️ TOKEN GAMBLING · REAL STAKES</span><button type="button" class="chip" style="padding:3px 9px;font-size:11px;border-color:#facc15;color:#fde047" data-cas="go-cage">💱 Cage</button></div>';

  // --- OFFLINE BLACKJACK ---
  if(casGame==="blackjack"){
    const b=casBj;
    const hideHole=(b&&b.phase==="play");
    const pv=b?casBjVal(b.player):0;
    const dv=b?(hideHole?casBjVal([b.dealer[0]]):casBjVal(b.dealer)):0;
    return '<div class="cas-felt">'
      +casCurrencyToggleHtml(b&&b.phase==="play")
      +modePill
      +'<div class="cas-banner'+(b?.tone?' '+b.tone:'')+'">'+(b?bgEsc(b.msg):'🃏 Choose your wager and tap Deal to beat the Dealer to 21!')+'</div>'
      +(b?(
        '<div style="text-align:center"><small style="font-size:11px;font-weight:950;letter-spacing:1.4px;color:#fde047">DEALER ('+(hideHole?dv+'+?':dv)+')</small>'
        +'<div class="cas-cards-row" style="margin-top:6px">'+b.dealer.map((c,i)=>casCardHtml(c,hideHole&&i===1)).join("")+'</div></div>'
        +'<div style="text-align:center"><small style="font-size:11px;font-weight:950;letter-spacing:1.4px;color:#86efac">YOUR HAND ('+pv+') · BET '+casFmt(b.bet,b.curr)+'</small>'
        +'<div class="cas-cards-row" style="margin-top:6px">'+b.player.map(c=>casCardHtml(c,false)).join("")+'</div></div>'
      ):'')
      +(b&&b.phase==="play"
        ?('<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
            +'<button type="button" class="cas-btn-gold" data-cas="bj-hit">➕ Hit</button>'
            +'<button type="button" class="cas-btn-red" data-cas="bj-stand">✋ Stand</button>'
          +'</div>'
          +(b.player.length===2?'<button type="button" class="cas-btn-green" data-cas="bj-dbl" '+(casBal(b.curr)<b.bet?'disabled':'')+'>⚡ Double Down ('+casFmt(b.bet,b.curr)+')</button>':''))
        :(casBetSelectorHtml(false)+(casIsBroke()?'':'<button type="button" class="cas-btn-gold" data-cas="bj-deal">🃏 Deal Hand · '+casFmt(casBet)+'</button>')))
    +'</div>';
  }

  // --- OFFLINE EUROPEAN ROULETTE ---
  if(casGame==="roulette"){
    const tot=casRlTotalBet();
    const chipTag=k=>casRlBets[k]?'<span class="cas-rl-chip-tag">'+casRlBets[k]+'</span>':'';
    return '<div class="cas-felt">'
      +casCurrencyToggleHtml(casRlSpinning||tot>0)
      +modePill
      +'<div class="cas-banner'+(casMsgType?' '+casMsgType:'')+'">'+(casMsg?casMsgHtml(casMsg):'🎡 Tap bets on the felt, then launch the ivory ball!')+'</div>'
      +casRlStageHtml(casRlLastNum,casRlSpinning)
      +casBetSelectorHtml(casRlSpinning)
      +(casIsBroke()&&tot===0?'':(
        '<div class="cas-rl-grid">'
          +'<button type="button" class="cas-rl-bet red'+(casRlBets.red?' has-chip':'')+'" data-cas="rl-bet" data-v="red">RED ('+cfg.rlEvenMult+'×)'+chipTag("red")+'</button>'
          +'<button type="button" class="cas-rl-bet blk'+(casRlBets.black?' has-chip':'')+'" data-cas="rl-bet" data-v="black">BLACK ('+cfg.rlEvenMult+'×)'+chipTag("black")+'</button>'
          +'<button type="button" class="cas-rl-bet grn'+(casRlBets.n_0?' has-chip':'')+'" data-cas="rl-bet" data-v="n_0">0 ('+cfg.rlStraightMult+'×)'+chipTag("n_0")+'</button>'
          +'<button type="button" class="cas-rl-bet'+(casRlBets.even?' has-chip':'')+'" data-cas="rl-bet" data-v="even">EVEN'+chipTag("even")+'</button>'
          +'<button type="button" class="cas-rl-bet'+(casRlBets.odd?' has-chip':'')+'" data-cas="rl-bet" data-v="odd">ODD'+chipTag("odd")+'</button>'
          +'<button type="button" class="cas-rl-bet'+(casRlBets.low?' has-chip':'')+'" data-cas="rl-bet" data-v="low">1–18'+chipTag("low")+'</button>'
          +'<button type="button" class="cas-rl-bet'+(casRlBets.d1?' has-chip':'')+'" data-cas="rl-bet" data-v="d1">1st 12 ('+cfg.rlDozenMult+'×)'+chipTag("d1")+'</button>'
          +'<button type="button" class="cas-rl-bet'+(casRlBets.d2?' has-chip':'')+'" data-cas="rl-bet" data-v="d2">2nd 12 ('+cfg.rlDozenMult+'×)'+chipTag("d2")+'</button>'
          +'<button type="button" class="cas-rl-bet'+(casRlBets.d3?' has-chip':'')+'" data-cas="rl-bet" data-v="d3">3rd 12 ('+cfg.rlDozenMult+'×)'+chipTag("d3")+'</button>'
        +'</div>'
        +'<details style="background:rgba(0,0,0,.3);padding:8px;border-radius:12px"><summary style="font-size:12px;font-weight:900;color:#fde047;cursor:pointer">🎯 Straight-Up Numbers 1–36 ('+cfg.rlStraightMult+'× Payout)</summary>'
          +'<div class="cas-rl-nums">'+Array.from({length:36},(_,i)=>{const n=i+1,k="n_"+n;return '<button type="button" class="cas-rl-num '+casRlColor(n)+(casRlBets[k]?' has-chip':'')+'" data-cas="rl-bet" data-v="'+k+'">'+n+chipTag(k)+'</button>'}).join("")+'</div>'
        +'</details>'
        +'<div style="display:grid;grid-template-columns:1fr auto;gap:8px">'
          +'<button type="button" class="cas-btn-gold" data-cas="rl-spin" '+((casRlSpinning||tot<=0)?'disabled':'')+'>'+(casRlSpinning?'🎡 Ball Spinning…':'🎡 Spin Wheel · Total '+casFmt(tot))+'</button>'
          +'<button type="button" class="cas-btn-dark" style="width:auto;padding:0 14px" data-cas="rl-clear" '+(casRlSpinning?'disabled':'')+'>Clear</button>'
        +'</div>'
      ))
    +'</div>';
  }

  // --- OFFLINE NEON JACKPOT SLOTS ---
  if(casGame==="slots"){
    return '<div class="cas-felt neon-slots">'
      +casCurrencyToggleHtml(casSlotSpinning)
      +modePill
      +'<div class="cas-banner'+(casMsgType?' '+casMsgType:'')+'">'+(casSlotMsg?bgEsc(casSlotMsg):'🎰 Pull the Neon Lever! Match 3 for Jackpots or 2 for Mini Wins!')+'</div>'
      +casSlotsCabinetHtml(casSlotReels,casSlotSpinning,casSlotWon,cfg)
      +casBetSelectorHtml(casSlotSpinning)
      +(casIsBroke()?'':'<button type="button" class="cas-btn-gold" data-cas="sl-spin" '+(casSlotSpinning?'disabled':'')+'>'+(casSlotSpinning?'🎰 REELS SPINNING…':'🎰 SPIN REELS · '+casFmt(casBet))+'</button>')
    +'</div>';
  }

  // --- OFFLINE RIDE THE BUS ---
  if(casGame==="ridethebus"){
    const b=casBus;
    const st=b?b.stage:0;
    const labels=[["R1 · R/B",cfg.busM1+"×"],["R2 · Hi/Lo",cfg.busM2+"×"],["R3 · In/Out",cfg.busM3+"×"],["R4 · Suit",cfg.busM4+"×"]];
    let actionHtml="";
    if(b&&b.phase==="play"){
      if(st===0)actionHtml='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" class="cas-btn-red" data-cas="bus-g" data-v="red">♥♦ RED</button><button type="button" class="cas-btn-dark" style="background:#111827;border-color:#94a3b8" data-cas="bus-g" data-v="black">♠♣ BLACK</button></div>';
      else if(st===1)actionHtml='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" class="cas-btn-green" data-cas="bus-g" data-v="higher">⬆️ HIGHER</button><button type="button" class="cas-btn-red" data-cas="bus-g" data-v="lower">⬇️ LOWER</button></div>';
      else if(st===2)actionHtml='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" class="cas-btn-green" data-cas="bus-g" data-v="inside">↔️ INSIDE</button><button type="button" class="cas-btn-red" data-cas="bus-g" data-v="outside">⬅️➡️ OUTSIDE</button></div>';
      else actionHtml='<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">'+["♠","♥","♦","♣"].map(su=>'<button type="button" class="'+(su==="♥"||su==="♦"?'cas-btn-red':'cas-btn-dark')+'" style="font-size:24px" data-cas="bus-g" data-v="'+su+'">'+su+'</button>').join("")+'</div>';
      if(st>=1){
        actionHtml+='<button type="button" class="cas-btn-gold" style="margin-top:4px" data-cas="bus-cash">💵 Cash Out · '+casFmt(Math.round(b.bet*casBusMult(st)),b.curr)+'</button>';
      }
    }else{
      actionHtml=casBetSelectorHtml(false)+(casIsBroke()?'':'<button type="button" class="cas-btn-gold" data-cas="bus-start">🚌 Board the Bus · '+casFmt(casBet)+'</button>');
    }
    return '<div class="cas-felt">'
      +casCurrencyToggleHtml(b&&b.phase==="play")
      +modePill
      +'<div class="cas-banner'+(b?.tone?' '+b.tone:'')+'">'+(b?bgEsc(b.msg):'🚌 Survive 4 card rounds to hit '+cfg.busM4+'× — or Cash Out after any win!')+'</div>'
      +'<div class="cas-bus-steps">'+labels.map(([lb,mu],i)=>'<div class="cas-bus-step'+(b&&i<st?' done':(b&&b.phase==="play"&&i===st?' cur':''))+'"><small>'+lb+'</small><b>'+mu+'</b></div>').join("")+'</div>'
      +'<div class="cas-cards-row">'+[0,1,2,3].map(i=>b&&b.cards[i]?casCardHtml(b.cards[i],false):casCardHtml(null,true)).join("")+'</div>'
      +actionHtml
    +'</div>';
  }

  // --- OFFLINE CASINO CRASH ---
  const cr=casCrash;
  const isFly=(cr&&cr.phase==="flying");
  const isBoom=(cr&&cr.phase==="boom");
  return '<div class="cas-felt crash-bg">'
    +casCurrencyToggleHtml(isFly)
    +modePill
    +'<div class="cas-banner'+(cr?.tone?' '+cr.tone:'')+'">'+(cr?bgEsc(cr.msg):'🚀 Launch the rocket & Cash Out before it explodes!')+'</div>'
    +casCrashScreenHtml(cr?cr.mult:1.00,isFly,isBoom,isFly?'LIVE MULTIPLIER CLIMBING…':(cr?.phase==="cashed"?'CASHED OUT SAFE!':(isBoom?'BOOM · ROCKET CRASHED!':'READY FOR LIFTOFF')))
    +(isFly
      ?('<button type="button" id="cas-cr-cashbtn" class="cas-btn-gold" data-cas="cr-cash">💵 CASH OUT · '+casFmt(Math.round(cr.bet*cr.mult),cr.curr)+'</button>')
      :(casBetSelectorHtml(false)+(casIsBroke()?'':'<button type="button" class="cas-btn-green" data-cas="cr-go">🚀 Launch Rocket · '+casFmt(casBet)+'</button>')))
  +'</div>';
}

// --- ONLINE MULTIPLAYER CASINO TABLE HTML ---
function casOnlinePlayHtml(){
  const st=casOnState;
  const cfg=casGetCfg();
  const g=st.casinoGame||casGame;
  const mode=casNormMode(st.curr);
  const gm=CAS_GAME_META[g]||CAS_GAME_META.blackjack;
  const seats=Object.values(st.seats||{});
  const me=st.seats?.[H.uid];
  const readyCount=seats.filter(x=>x.status==="ready"&&x.bet>0).length;

  const seatsHtml='<div class="cas-on-seats">'+seats.map(s=>{
    const av=s.photo?'<img src="'+bgEsc(s.photo)+'" alt="">':bgEsc((s.name||"P")[0].toUpperCase());
    const stackLbl=(mode==="normal"&&typeof s.stack==="number")?('🍃 '+s.stack.toLocaleString()+' · '):'';
    const resTxt=casOnAnimBusy?(s.bet>0?casFmt(s.bet,mode):'Watching…'):(s.result||((s.bet>0)?casFmt(s.bet,mode):'Betting…'));
    return '<div class="cas-seat'+(s.status==="playing"?' turn':'')+(s.busted?' busted':'')+'">'
      +'<div class="cas-seat-av">'+av+'</div>'
      +'<div><b style="display:block;font-size:12px">'+bgEsc(s.name)+'</b>'
      +'<small style="color:#fde68a;font-size:10px">'+stackLbl+(s.busted?'💀 0 Chips':resTxt)+'</small></div>'
    +'</div>';
  }).join("")+'</div>';

  let centerHtml="";
  if(g==="blackjack"&&st.phase!=="betting"){
    const hideHole=(st.phase==="playing");
    centerHtml+='<div style="text-align:center"><small style="font-size:11px;font-weight:950;color:#fde047">DEALER ('+(hideHole?casBjVal([st.dealerHand?.[0]||{}])+'+?':casBjVal(st.dealerHand))+')</small>'
      +'<div class="cas-cards-row" style="margin-top:5px">'+(st.dealerHand||[]).map((c,i)=>casCardHtml(c,hideHole&&i===1)).join("")+'</div></div>';
    if(me&&me.hand&&me.hand.length){
      centerHtml+='<div style="text-align:center"><small style="font-size:11px;font-weight:950;color:#86efac">YOUR HAND ('+casBjVal(me.hand)+')</small>'
        +'<div class="cas-cards-row" style="margin-top:5px">'+me.hand.map(c=>casCardHtml(c,false)).join("")+'</div></div>';
    }
  }else if(g==="slots"&&st.phase==="settled"){
    if(me?.reels?.length===3){
      centerHtml+=casSlotsCabinetHtml(me.reels,casSlotSpinning,(me.payout>0)&&!casOnAnimBusy,cfg);
    }
    if(!casOnAnimBusy){
      centerHtml+='<div style="display:grid;gap:6px">'+seats.filter(s=>s.bet>0).map(s=>'<div class="cas-mission-card" style="padding:8px 10px"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+bgEsc(s.name)+'</b><span style="font-size:22px">'+(s.reels||[]).join(" ")+'</span><b style="color:'+(s.payout>0?'#4ade80':'#fca5a5')+'">'+bgEsc(s.result)+'</b></div></div>').join("")+'</div>';
    }
  }else if(g==="roulette"&&st.phase==="settled"&&st.winNum!==null&&st.winNum!==undefined){
    centerHtml+=casRlStageHtml(st.winNum,casRlSpinning);
  }else if(g==="ridethebus"&&st.phase==="settled"&&Array.isArray(st.busCards)&&st.busCards.length){
    centerHtml+='<div class="cas-cards-row">'+st.busCards.slice(0,2).map(c=>casCardHtml(c,false)).join("")+'</div>';
  }else if(g==="crash"&&st.phase==="settled"){
    centerHtml+=casCrashScreenHtml(casOnAnimBusy?1.00:(+st.crashAt||1),casOnAnimBusy,!casOnAnimBusy,casOnAnimBusy?'ROCKET CLIMBING…':'CRASHED AT '+(+st.crashAt||1).toFixed(2)+'×!');
  }

  let actHtml="";
  if(st.phase==="betting"){
    if(me?.busted||casIsBroke(mode)){
      actHtml=casBetSelectorHtml(false);
    }else if(me&&me.status==="ready"){
      actHtml='<div class="cg-wait-box">✅ Your bet of '+casFmt(me.bet,mode)+' is locked! Waiting for table…</div>';
    }else{
      actHtml=casBetSelectorHtml(false);
      if(g==="roulette"){
        actHtml+='<div class="cas-rl-grid">'
          +[["red","RED"],["black","BLACK"],["zero","0 (36×)"],["even","EVEN"],["odd","ODD"],["d1","1st 12"]].map(([k,l])=>'<button type="button" class="cas-rl-bet '+(k==="red"?'red':(k==="black"?'blk':(k==="zero"?'grn':'')))+'" data-cas="on-bet" data-v="'+k+'">Bet '+l+'</button>').join("")
        +'</div>';
      }else if(g==="ridethebus"){
        actHtml+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" class="cas-btn-red" data-cas="on-bet" data-v="red">♥♦ Bet RED</button><button type="button" class="cas-btn-dark" data-cas="on-bet" data-v="black">♠♣ Bet BLACK</button><button type="button" class="cas-btn-green" data-cas="on-bet" data-v="higher">⬆️ Bet HIGHER</button><button type="button" class="cas-btn-gold" data-cas="on-bet" data-v="lower">⬇️ Bet LOWER</button></div>';
      }else if(g==="crash"){
        actHtml+='<div class="chips" style="justify-content:center">'+["1.5","2.0","3.0","5.0","10.0"].map(x=>'<button type="button" class="cas-btn-green" style="width:auto;padding:8px 12px;min-height:42px;font-size:13px" data-cas="on-bet" data-v="'+x+'">🎯 Auto-Cash @ '+x+'×</button>').join("")+'</div>';
      }else{
        actHtml+='<button type="button" class="cas-btn-gold" data-cas="on-bet" data-v="">💰 Lock In Bet · '+casFmt(casBet,mode)+'</button>';
      }
    }
    if(casHost){
      actHtml+='<button type="button" class="cas-btn-green" style="margin-top:4px" data-cas="on-go" '+(readyCount<1?'disabled':'')+'>'+(g==="blackjack"?'🃏 Deal Table':(g==="roulette"?'🎡 Spin Wheel for Table':(g==="slots"?'🎰 Spin Slot Battle':(g==="crash"?'🚀 Launch Crash':'🚌 Reveal Bus'))))+' ('+readyCount+' Ready)</button>';
      if(mode==="normal"){
        actHtml+='<button type="button" class="cas-btn-dark" style="margin-top:4px" data-cas="on-reset-stacks">🔄 Reset All Free Stacks ('+(+st.startStack||casStartStack).toLocaleString()+' 🍃)</button>';
      }
    }
  }else if(st.phase==="playing"&&g==="blackjack"){
    if(me&&me.status==="playing"){
      actHtml='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" class="cas-btn-gold" data-cas="on-bj-hit">➕ Hit</button><button type="button" class="cas-btn-red" data-cas="on-bj-stand">✋ Stand</button></div>';
    }else{
      actHtml='<div class="cg-wait-box">Waiting for other seated players to finish their hands…</div>';
    }
  }else if(st.phase==="settled"&&!casOnAnimBusy){
    actHtml=casHost
      ?('<div style="display:grid;gap:7px"><button type="button" class="cas-btn-gold" data-cas="on-next">↻ Next Round</button>'
        +(mode==="normal"?'<button type="button" class="cas-btn-green" data-cas="on-reset-stacks">🔄 Reset All Free Stacks ('+(+st.startStack||casStartStack).toLocaleString()+' 🍃)</button>':'')
        +'<button type="button" class="cas-btn-dark" data-cas="on-tolobby">Switch Casino Game / Lobby</button></div>')
      :'<div class="cg-wait-box">Waiting for host to deal the next round…</div>';
  }

  return '<div class="cas-felt'+(g==="slots"?' neon-slots':(g==="crash"?' crash-bg':''))+'">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:900;color:'+(mode==="normal"?'#6ee7b7':'#fde047')+'"><span>'+gm.ico+' '+gm.name+' · Round #'+(st.round||1)+'</span><span>'+(mode==="normal"?'🍃 Chill Free Chips':'🎟️ Token Gambling')+'</span></div>'
    +seatsHtml
    +'<div class="cas-banner">'+(casOnAnimBusy?(g==="roulette"?"🎡 Ivory ball spinning…":(g==="slots"?"🎰 Reels spinning…":"🚀 Rocket climbing…")):bgEsc(st.log||""))+'</div>'
    +centerHtml
    +actHtml
  +'</div>';
}

// --- MAIN CASINO MOUNT & RENDER ---
function casMount(body,title="🎰 Casino Royale"){
  document.body.classList.toggle("cas-studio-on",Boolean(casScreen));
  renderToApp("cas:"+casScreen+":"+casHubTab+":"+casGame,
    '<div class="row b-page-head" style="margin:0">'
      +'<button type="button" class="ib" data-cas="back" aria-label="Back">‹</button>'
      +'<h2 style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+title+'</h2>'
      +'<button type="button" class="chip" data-cas="home" style="padding:6px 10px;font-size:13px">🏠</button>'
    +'</div>'
    +'<div class="b-flow">'
    +casWalletBarHtml()
    +(casErr?'<div class="idg-error" style="margin:0">'+bgEsc(casErr)+'</div>':'')
    +body
    +'</div>'
    +'<p class="idg-small" style="text-align:center;margin-top:12px">CHIFCHAF CASINO <b style="color:#facc15">v241</b> · '+BUILD+'</p>'
  );
}

function casRender(){
  if(!casScreen)return;

  if(casScreen==="hub"){
    const mReady=casClaimableMissionCount();
    const art=window.CHIF_ART&&window.CHIF_ART.isReady("casino")
      ?('<div class="cas-hero-thumb">'+window.CHIF_ART.imgHtml("casino","","Casino")+'</div>')
      :'<div class="cas-hero-thumb" style="display:grid;place-items:center;font-size:36px">🎰</div>';
    casMount(
      '<div class="cas-hero">'+art+'<div class="cas-hero-copy"><small>VIP FLOOR · CHILL OR REAL STAKES</small><b>CASINO ROYALE</b><p>Play stress-free <b>🍃 Normal Mode</b> with customizable free chips, or exchange Coins for <b>🎟️ Token Gambling</b> &amp; Missions!</p></div></div>'
      +'<div class="cas-tabs">'
        +'<button type="button" class="cas-tab'+(casHubTab==="games"?' on':'')+'" data-cas="tab" data-v="games">🎰 Games ('+admGetVisibleSectionItems("casino").length+')</button>'
        +'<button type="button" class="cas-tab'+(casHubTab==="exchange"?' on':'')+'" data-cas="tab" data-v="exchange">💱 Exchange</button>'
        +'<button type="button" class="cas-tab'+(casHubTab==="missions"?' on':'')+'" data-cas="tab" data-v="missions">🎯 Missions'+(mReady?'<span class="cas-tab-dot">'+mReady+'</span>':'')+'</button>'
      +'</div>'
      +(casMsg&&casHubTab!=="games"?'<div class="cas-banner '+(casMsgType||'win')+'">'+casMsgHtml(casMsg)+'</div>':'')
      +(casHubTab==="games"?casHubGamesHtml():(casHubTab==="exchange"?casExchangeHtml():casMissionsHtml()))
    );
    return;
  }

  if(casScreen==="mode"){
    const gm=CAS_GAME_META[casGame]||CAS_GAME_META.blackjack;
    const art=window.CHIF_ART&&window.CHIF_ART.isReady(gm.id)?window.CHIF_ART.imgHtml(gm.id,"",gm.name):gm.ico;
    const isNorm=(casNormMode(casCurr)==="normal");
    const needTok=(!isNorm&&casTokens()<casMinBet("tokens"));
    casMount(
      '<div class="cas-hero"><div class="cas-hero-thumb">'+art+'</div><div class="cas-hero-copy"><small>CASINO TABLE</small><b>'+gm.name+'</b><p>'+gm.desc+'</p></div></div>'
      +casCurrencyToggleHtml(false)
      +(isNorm
        ?casStartStackPickerHtml(false)
        :('<div class="cas-stack-box" style="border-color:rgba(250,204,21,.45);background:rgba(36,24,6,.85)">'
          +'<h4 style="color:#fde047"><span>🎟️ Token Gambling · Real Stakes</span><span>'+casTokens().toLocaleString()+' 🎟️</span></h4>'
          +'<p class="idg-small" style="margin:0;color:#fef3c7">Play with Casino Tokens exchanged from your Chifchaf Coins. Wins count toward 🎯 Missions &amp; can be cashed back into Coins!</p>'
          +(needTok?'<button type="button" class="cas-btn-gold" style="min-height:40px;font-size:13.5px" data-cas="go-cage">💱 Exchange '+casCoinIco(16)+' Coins → Tokens</button>':'')
        +'</div>'))
      +'<div style="display:grid;gap:10px;margin-top:4px">'
        +'<button type="button" class="cas-gbtn '+gm.cls+'" data-cas="go-off"><div class="cas-gthumb" style="width:54px;height:54px;font-size:26px">📱</div><div><b>Play Solo / Offline</b><small>'+(isNorm?('Start fresh with '+casStartStack.toLocaleString()+' free chips · Stress-free, zero real coins on the line!'):'Real stakes using your exchanged Casino Tokens · Counts toward Missions!')+'</small></div><span style="margin-left:auto;font-size:22px;color:#fde047">›</span></button>'
        +'<button type="button" class="cas-gbtn g-rl" data-cas="go-on-create"><div class="cas-gthumb" style="width:54px;height:54px;font-size:26px">🌐</div><div><b>Host Online Casino Table (2–8P)</b><small>Friends join on their own phones · Pick Chill Free Chips (choose stack!) or Token Gambling in lobby!</small></div><span style="margin-left:auto;font-size:22px;color:#fde047">›</span></button>'
        +'<button type="button" class="cas-gbtn g-bj" data-cas="go-on-join"><div class="cas-gthumb" style="width:54px;height:54px;font-size:26px">🔗</div><div><b>Join Online Casino Table</b><small>Enter a 7-character room code (or use Quick Join on the Home screen).</small></div><span style="margin-left:auto;font-size:22px;color:#fde047">›</span></button>'
      +'</div>',
      gm.ico+" "+gm.name
    );
    return;
  }

  if(casScreen==="offline"){
    const gm=CAS_GAME_META[casGame]||CAS_GAME_META.blackjack;
    casMount(casOfflinePlayHtml(),gm.ico+" "+gm.name);
    if(casGame==="roulette"&&casRlBallVisible&&!casRlSpinning){
      casPositionRlBall(document.getElementById("cas-rl-stage"),document.getElementById("cas-rl-ball"),casRlBallAngle,casRlBallRad,1);
    }
    return;
  }

  if(casScreen==="on-create"||casScreen==="on-join"){
    const isC=(casScreen==="on-create");
    casMount(
      '<div class="sec"><h3><span>'+(isC?'🌐 Host Online Casino Table':'🔗 Join Casino Table')+'</span></h3>'
      +profileFieldHtml()
      +(isC?'':'<div class="idg-code-entry" style="margin-top:10px"><input id="cas-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(casJoinCode)+'" placeholder="ROOM CODE"></div>')
      +'<button type="button" class="cas-btn-gold" style="margin-top:12px" data-cas="'+(isC?'make':'join')+'" '+(casBusy?'disabled':'')+'>'+(casBusy?(isC?'Opening Table…':'Joining…'):(isC?'Create Casino Table':'Join Casino Table'))+'</button></div>'
    );
    return;
  }

  if(casScreen==="on-lobby"&&casRoom){
    const ids=casOnIds();
    const g=casMeta.casinoGame||casGame;
    const mode=casNormMode(casMeta.curr||casCurr);
    const stStack=Math.max(10,Math.floor(+casMeta.startStack||casStartStack||500));
    const gm=CAS_GAME_META[g]||CAS_GAME_META.blackjack;
    const plHtml=ids.map(id=>{
      const pl=casOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:38px;height:38px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:38px;height:38px;border-radius:10px;display:grid;place-items:center;background:#facc15;color:#111;font-weight:1000">🎰</div>';
      return '<div class="idg-player">'+av+'<b>'+bgEsc(pl.name||"Player")+(id===casMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
    }).join("");
    casMount(
      '<div class="sec" style="text-align:center"><small class="b-overline">CASINO TABLE CODE</small><div class="idg-code">'+bgEsc(casRoom)+'</div></div>'
      +'<div class="sec"><h3><span>Seated Players</span><span>'+ids.length+'/8</span></h3>'+plHtml+'</div>'
      +(casHost?(
        '<div class="sec"><h3><span>🎰 Select Table Game &amp; Mode</span></h3>'
          +'<div class="chips" style="margin-bottom:10px">'+Object.values(CAS_GAME_META).map(x=>'<button type="button" class="chip'+(g===x.id?' on':'')+'" data-cas="on-set-game" data-v="'+x.id+'">'+x.ico+' '+x.name+'</button>').join("")+'</div>'
          +'<div class="chips" style="margin-bottom:10px">'
            +'<button type="button" class="chip'+(mode==="normal"?' on':'')+'" data-cas="on-set-curr" data-v="normal">🍃 Normal Mode (Free Chips)</button>'
            +'<button type="button" class="chip'+(mode==="tokens"?' on':'')+'" data-cas="on-set-curr" data-v="tokens">🎟️ Token Gambling (Real Stakes)</button>'
          +'</div>'
          +(mode==="normal"?casStartStackPickerHtml(true):'<p class="idg-small" style="margin:0;color:#fde68a">🎟️ Real Stakes: Every player gambles their own exchanged Casino Tokens! Strict No-Rebuy applies.</p>')
        +'</div>'
        +'<button type="button" class="cas-btn-gold" data-cas="on-start">🎲 Open Table &amp; Start Betting!</button>'
      ):(
        '<div class="sec"><h3><span>Table Settings</span><span>'+gm.ico+' '+gm.name+'</span></h3>'
          +'<p class="idg-small" style="margin:0">'+(mode==="normal"?('🍃 <b>Chill Normal Mode</b> · Every player starts with <b>'+stStack.toLocaleString()+' Free Chips</b> (No real coins on the line!)'):'🎟️ <b>Token Gambling</b> · Real exchanged Casino Tokens on the line!')+'</p>'
        +'</div>'
        +'<div class="cg-wait-box">Waiting for host <b>'+bgEsc(casOnName(casMeta.hostUid))+'</b> to open the table…</div>'
      ))
      +'<button type="button" class="cas-btn-dark" data-cas="on-leave">'+(casHost?'Close Table':'Leave Table')+'</button>'
    );
    return;
  }

  if(casScreen==="on-play"&&casRoom&&casOnState.phase){
    casMount(casOnlinePlayHtml(),"🌐 Live Casino Table");
    if(casOnState.casinoGame==="roulette"&&casRlBallVisible&&!casRlSpinning){
      casPositionRlBall(document.getElementById("cas-rl-stage"),document.getElementById("cas-rl-ball"),casRlBallAngle,casRlBallRad,1);
    }
  }
}

// ============================================================================
// ADMIN STUDIO — FULL `🎰 CASINO` TAB (PRICES, PAYOUTS, MISSIONS & GIFT TOKENS)
// ============================================================================
function casAdmEnsureDraft(){
  if(!H.admCfg.casino||typeof H.admCfg.casino!=="object")H.admCfg.casino=casGetCfg();
  if(!Array.isArray(H.admCfg.casino.missions))H.admCfg.casino.missions=casDefaultCfg().missions.map(x=>({...x}));
  return H.admCfg.casino;
}

function casAdmTabHtml(){
  const c=casGetCfg();
  const modeOpts=[["any","Any Mode"],["blackjack","Blackjack"],["roulette","Roulette"],["slots","Slots"],["ridethebus","Ride the Bus"],["crash","Crash"]];
  return '<div class="adm-sec"><h4><span>💱 Exchange Rates &amp; Rules</span><span style="color:#fde047">Live Sync</span></h4>'
    +'<div class="adm-econ-grid">'
      +'<label class="adm-econ-fld">1 Coin → Tokens<input type="number" min="1" step="1" data-adm-cas="tokensPerCoin" value="'+c.tokensPerCoin+'"></label>'
      +'<label class="adm-econ-fld">Tokens → 1 Coin Cashout<input type="number" min="1" step="1" data-adm-cas="tokensToCoinCost" value="'+c.tokensToCoinCost+'"></label>'
      +'<label class="adm-econ-fld">New Acct Starter Tokens<input type="number" min="0" step="10" data-adm-cas="starterTokens" value="'+c.starterTokens+'"></label>'
      +'<label class="adm-econ-fld">Default Normal Free Chips<input type="number" min="50" step="50" data-adm-cas="defaultFreeStack" value="'+c.defaultFreeStack+'"></label>'
      +'<label class="adm-econ-fld">Min / Max Token Bet<div style="display:flex;gap:4px"><input type="number" min="1" data-adm-cas="minBetTok" value="'+c.minBetTok+'"><input type="number" min="10" data-adm-cas="maxBetTok" value="'+c.maxBetTok+'"></div></label>'
    +'</div>'
    +'<div class="chips" style="margin-top:8px">'
      +'<button type="button" class="chip'+(c.noRebuy?' on':'')+'" data-adm-cas-tog="noRebuy">🚫 Strict No-Rebuy (Tokens): '+(c.noRebuy?'ON':'OFF')+'</button>'
      +'<button type="button" class="chip'+(c.allowCashout?' on':'')+'" data-adm-cas-tog="allowCashout">🏦 Token Cash-Out: '+(c.allowCashout?'ON':'OFF')+'</button>'
    +'</div></div>'

    +'<div class="adm-sec"><h4><span>🎲 Game Payout Multipliers</span></h4>'
    +'<div class="adm-econ-grid">'
      +'<label class="adm-econ-fld">Blackjack Natural ×<input type="number" step="0.1" min="1.5" data-adm-cas="bjNatMult" value="'+c.bjNatMult+'"></label>'
      +'<label class="adm-econ-fld">Roulette Straight ×<input type="number" step="1" min="5" data-adm-cas="rlStraightMult" value="'+c.rlStraightMult+'"></label>'
      +'<label class="adm-econ-fld">Roulette Dozen ×<input type="number" step="0.5" min="1.5" data-adm-cas="rlDozenMult" value="'+c.rlDozenMult+'"></label>'
      +'<label class="adm-econ-fld">Roulette Even/Color ×<input type="number" step="0.1" min="1.2" data-adm-cas="rlEvenMult" value="'+c.rlEvenMult+'"></label>'
      +'<label class="adm-econ-fld">Slots Jackpot ×<input type="number" step="1" min="5" data-adm-cas="slotsJackpotMult" value="'+c.slotsJackpotMult+'"></label>'
      +'<label class="adm-econ-fld">Slots Pair ×<input type="number" step="0.1" min="1" data-adm-cas="slotsPairMult" value="'+c.slotsPairMult+'"></label>'
      +'<label class="adm-econ-fld">Bus R1 / R2 ×<div style="display:flex;gap:4px"><input type="number" step="0.1" data-adm-cas="busM1" value="'+c.busM1+'"><input type="number" step="0.5" data-adm-cas="busM2" value="'+c.busM2+'"></div></label>'
      +'<label class="adm-econ-fld">Bus R3 / R4 ×<div style="display:flex;gap:4px"><input type="number" step="0.5" data-adm-cas="busM3" value="'+c.busM3+'"><input type="number" step="1" data-adm-cas="busM4" value="'+c.busM4+'"></div></label>'
    +'</div></div>'

    +'<div class="adm-sec"><h4><span>🎯 Casino Missions (Tokens Won → Coins)</span><span>'+c.missions.length+' active</span></h4>'
    +'<p class="idg-small" style="margin:0 0 8px">Modify mission names, game modes, Token win targets, Coin rewards, or add/delete missions!</p>'
    +c.missions.map((m,i)=>'<div class="adm-tile-row" style="gap:6px">'
      +'<div class="row" style="margin:0"><input data-adm-cm-i="'+i+'" data-adm-cm-f="title" value="'+esc(m.title)+'" placeholder="Mission title" style="min-height:36px;padding:6px 9px;font-size:13px">'
      +'<button type="button" class="ib" style="width:34px;height:34px;font-size:13px" data-adm-cm-del="'+i+'">✕</button></div>'
      +'<div style="display:grid;grid-template-columns:1.2fr 1fr .8fr auto;gap:5px;align-items:center">'
        +'<select data-adm-cm-i="'+i+'" data-adm-cm-f="mode" style="min-height:34px;padding:4px 6px;border-radius:9px;background:#130e2b;color:#fff;border:1px solid #5e509e;font-size:12px">'+modeOpts.map(([v,l])=>'<option value="'+v+'"'+(m.mode===v?' selected':'')+'>'+l+'</option>').join("")+'</select>'
        +'<input type="number" min="10" step="50" data-adm-cm-i="'+i+'" data-adm-cm-f="target" value="'+m.target+'" title="Tokens target" style="min-height:34px;padding:5px 7px;font-size:12.5px">'
        +'<input type="number" min="0.5" step="0.5" data-adm-cm-i="'+i+'" data-adm-cm-f="reward" value="'+m.reward+'" title="Coin reward" style="min-height:34px;padding:5px 7px;font-size:12.5px">'
        +'<button type="button" class="chip'+(m.repeatable?' on':'')+'" style="padding:5px 7px;font-size:11px" data-adm-cm-rep="'+i+'" title="Repeatable">♻️</button>'
      +'</div>'
    +'</div>').join("")
    +'<button type="button" class="chip" style="margin-top:6px" data-adm-cm-add="1">+ Add New Mission</button>'
    +'</div>'

    +'<div class="adm-sec"><h4><span>🎟️ Grant / Set Player Tokens (Bailout)</span></h4>'
    +'<div class="row" style="margin:0 0 6px"><input id="adm-cas-tid" value="'+esc(casAdmGiftId)+'" placeholder="Special ID (e.g. CC-4829)" style="text-transform:uppercase;font-family:ui-monospace,monospace"><input id="adm-cas-tamt" type="number" value="'+esc(casAdmGiftAmt)+'" style="max-width:92px;flex:none;text-align:center"></div>'
    +'<div class="row" style="margin:0"><button type="button" class="btn" style="margin:0;padding:9px;font-size:13px" data-adm-cas-gift="add">+ Give Tokens</button><button type="button" class="btn ghost" style="margin:0;padding:9px;font-size:13px" data-adm-cas-gift="set">Set Tokens</button></div>'
    +'</div>';
}

// --- CASINO & ADMIN CASINO INPUT / CLICK LISTENERS ---
CHIF.input.onInput(["#adm-cas-tamt", "#adm-cas-tid", "#cas-code", "data-adm-cas", "data-adm-cm-f", "data-adm-cm-i", "data-cas-stack-inp"],e=>{
  const t=e.target;
  if(t.id==="cas-code"){casJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.id==="adm-cas-tid"){casAdmGiftId=t.value.toUpperCase();return}
  if(t.id==="adm-cas-tamt"){casAdmGiftAmt=t.value;return}
  if(t.dataset&&t.dataset.casStackInp){
    const v=Math.max(10,Math.min(100000,Math.floor(+t.value||500)));
    casStartStack=v;casFreeBal=v;
    if(t.dataset.casStackInp==="on"&&casHost&&casRoom){
      update(casR("meta"),{startStack:v}).catch(()=>{});
    }
    return;
  }
  if(t.dataset&&t.dataset.admCas){
    const c=casAdmEnsureDraft();
    c[t.dataset.admCas]=+t.value||0;
    H.admDirty=true;return;
  }
  if(t.dataset&&t.dataset.admCmI!==undefined){
    const c=casAdmEnsureDraft();
    const m=c.missions[+t.dataset.admCmI];
    if(m){
      const f=t.dataset.admCmF;
      m[f]=(f==="target"||f==="reward")?(+t.value||0):t.value;
      H.admDirty=true;
    }
  }
},true);

CHIF.input.onChange(["data-adm-cm-f", "data-adm-cm-i", "data-cas-stack-inp"],e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.casStackInp==="off"){
    casStartStack=Math.max(10,Math.min(100000,Math.floor(+t.value||500)));
    casFreeBal=casStartStack;casBet=casDefaultBet("normal");casRender();return;
  }
  if(t.dataset&&t.dataset.admCmI!==undefined&&t.dataset.admCmF==="mode"){
    const c=casAdmEnsureDraft();
    const m=c.missions[+t.dataset.admCmI];
    if(m){m.mode=t.value;H.admDirty=true}
  }
},true);

CHIF.input.onClick(["data-adm-cas-gift", "data-adm-cas-tog", "data-adm-cm-add", "data-adm-cm-del", "data-adm-cm-rep", "data-cas"],async e=>{
  // Admin Casino Controls
  const tog=e.target.closest("[data-adm-cas-tog]");
  if(tog){
    e.preventDefault();e.stopImmediatePropagation();
    const c=casAdmEnsureDraft(),k=tog.dataset.admCasTog;
    c[k]=!c[k];H.admDirty=true;admRenderModal();return;
  }
  const rep=e.target.closest("[data-adm-cm-rep]");
  if(rep){
    e.preventDefault();e.stopImmediatePropagation();
    const c=casAdmEnsureDraft(),m=c.missions[+rep.dataset.admCmRep];
    if(m){m.repeatable=!m.repeatable;H.admDirty=true;admRenderModal()}
    return;
  }
  const del=e.target.closest("[data-adm-cm-del]");
  if(del){
    e.preventDefault();e.stopImmediatePropagation();
    const c=casAdmEnsureDraft();
    c.missions.splice(+del.dataset.admCmDel,1);
    H.admDirty=true;admRenderModal();return;
  }
  const addm=e.target.closest("[data-adm-cm-add]");
  if(addm){
    e.preventDefault();e.stopImmediatePropagation();
    const c=casAdmEnsureDraft();
    c.missions.push({id:"m_"+Date.now().toString(36),title:"New Casino Mission",mode:"any",target:500,reward:5,repeatable:false});
    H.admDirty=true;admRenderModal();return;
  }
  const gft=e.target.closest("[data-adm-cas-gift]");
  if(gft){
    e.preventDefault();e.stopImmediatePropagation();
    const tid=chifNormId(casAdmGiftId||document.getElementById("adm-cas-tid")?.value||"");
    const amt=Math.max(0,Math.floor(+(casAdmGiftAmt||document.getElementById("adm-cas-tamt")?.value||0)));
    if(!tid){H.admMsg="Enter a valid Special ID first.";H.admMsgType="err";admRenderModal();return}
    try{
      const r=ref(db,"chifAccounts/"+tid);
      const s=await get(r);
      if(!s.exists()){H.admMsg="Account "+tid+" not found.";H.admMsgType="err";admRenderModal();return}
      const cur=typeof s.val().casinoTokens==="number"?s.val().casinoTokens:0;
      const nxt=gft.dataset.admCasGift==="set"?amt:(cur+amt);
      await update(r,{casinoTokens:nxt,updatedAt:Date.now()});
      H.admMsg="✓ "+tid+" now has "+nxt.toLocaleString()+" Casino Tokens!";H.admMsgType="ok";
    }catch(err){H.admMsg=err.message||String(err);H.admMsgType="err"}
    admRenderModal();return;
  }

  // Casino Player Controls
  const btn=e.target.closest("[data-cas]");
  if(!btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  const a=btn.dataset.cas;
  casErr="";
  try{
    if(a==="home"){
      if(casRoom&&!(await CHIF.ui.confirm(casHost?"Close this Casino table?":"Leave this table?")))return;
      if(casRoom){await casOnLeave();return}
      casStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(casRoom){if(!(await CHIF.ui.confirm(casHost?"Close this Casino table?":"Leave this table?")))return;await casOnLeave();return}
      if(casScreen==="offline"){casClearAnims();casBj=null;casBus=null;casCrash=null;casRlBets={};casMsg="";casSlotWon=false;casScreen="mode";casRender();return}
      if(casScreen==="on-create"||casScreen==="on-join"){casScreen="mode";casMsg="";casRender();return}
      if(casScreen==="mode"){if(casOpenedFromHub){casScreen="hub";casMsg="";casRender();}else{casStopAll();CHIF.nav.goHome();}return}
      casStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="tab"){casHubTab=btn.dataset.v||"games";casMsg="";window.CHIF_SFX?.play("soft");casRender();return}
    if(a==="go-cage"){casClearAnims();casScreen="hub";casHubTab="exchange";casRender();return}
    if(a==="pick-game"){casOpenedFromHub=true;casGame=btn.dataset.v||"blackjack";casCurr=casNormMode(casCurr);casBet=casDefaultBet(casCurr);casScreen="mode";window.CHIF_SFX?.play("soft");casRender();return}

    if(a==="set-curr"){
      const v=casNormMode(btn.dataset.v);
      casCurr=v;
      if(v==="normal"&&casFreeBal<1)casFreeBal=casStartStack;
      casBet=casDefaultBet(v);casRlBets={};casMsg="";casSlotMsg="";casSlotWon=false;
      window.CHIF_SFX?.play("soft");casRender();return;
    }
    if(a==="set-stack"){
      const v=Math.max(10,Math.min(100000,Math.floor(+btn.dataset.v||500)));
      casStartStack=v;casFreeBal=v;casBet=casDefaultBet("normal");
      window.CHIF_SFX?.play("soft");casRender();return;
    }
    if(a==="reset-free"){
      casClearAnims();
      casFreeBal=Math.max(10,Math.floor(casStartStack||500));
      casBet=casDefaultBet("normal");casRlBets={};casBj=null;casBus=null;casCrash=null;casSlotWon=false;
      casMsg="🍃 Refilled to "+casFreeBal.toLocaleString()+" Free Chips!";casMsgType="win";
      window.CHIF_SFX?.play("coin");casRender();return;
    }
    if(a==="set-bet"){
      const v=Math.floor(+btn.dataset.v||casMinBet());
      casBet=Math.min(casMaxBet(),Math.max(casMinBet(),v));
      window.CHIF_SFX?.play("chip");casRender();return;
    }

    // Exchange Cage
    if(a==="ex-amt"){casExAmt=Math.max(1,+btn.dataset.v||1);casRender();return}
    if(a==="ex-buy"){
      const cfg=casGetCfg();
      if(casCoins()<casExAmt){casErr="Not enough Chifchaf Coins!";casRender();return}
      const addTok=casExAmt*cfg.tokensPerCoin;
      await chifAcctPersist({coins:Math.round((casCoins()-casExAmt)*10)/10,casinoTokens:casTokens()+addTok});
      window.CHIF_SFX?.play("coin");
      casMsg="💱 Exchanged "+casExAmt+" {{CC}} for "+addTok.toLocaleString()+" Casino Tokens!";casMsgType="win";
      casRender();return;
    }
    if(a==="ex-cash"){
      const cfg=casGetCfg();if(!cfg.allowCashout)return;
      const cnt=Math.max(1,+btn.dataset.v||1);
      const cost=cnt*cfg.tokensToCoinCost;
      if(casTokens()<cost){casErr="Not enough Casino Tokens!";casRender();return}
      await chifAcctPersist({casinoTokens:casTokens()-cost,coins:Math.round((casCoins()+cnt)*10)/10});
      window.CHIF_SFX?.play("coin");
      casMsg="🏦 Cashed out "+cost.toLocaleString()+" 🎟️ for +"+cnt+" {{CC}} Chifchaf Coin"+(cnt===1?"":"s")+"!";casMsgType="win";
      casRender();return;
    }

    // Missions Claim
    if(a==="claim-m"){await casClaimMission(btn.dataset.v);return}

    // Offline Launch & Play
    if(a==="go-off"){
      casClearAnims();
      if(casNormMode(casCurr)==="normal")casFreeBal=Math.max(10,Math.floor(casStartStack||500));
      casBet=casDefaultBet(casCurr);
      casBj=null;casBus=null;casCrash=null;casRlBets={};casMsg="";casSlotMsg="";casSlotWon=false;casRlBallVisible=false;
      casScreen="offline";casRender();return;
    }
    if(a==="bj-deal"){await casBjDeal();return}
    if(a==="bj-hit"){await casBjHit();return}
    if(a==="bj-stand"){await casBjSettle(false);return}
    if(a==="bj-dbl"){await casBjDouble();return}
    if(a==="rl-bet"){casRlPlace(btn.dataset.v);return}
    if(a==="rl-clear"){casRlBets={};window.CHIF_SFX?.play("soft");casRender();return}
    if(a==="rl-spin"){await casRlSpin();return}
    if(a==="sl-spin"){await casSpinSlots();return}
    if(a==="bus-start"){await casBusStart();return}
    if(a==="bus-g"){await casBusGuess(btn.dataset.v);return}
    if(a==="bus-cash"){await casBusCashout();return}
    if(a==="cr-go"){await casCrashLaunch();return}
    if(a==="cr-cash"){await casCrashCashout();return}

    // Online Room Flow
    if(a==="go-on-create"){H.resetInlineProfile();casScreen="on-create";casRender();return}
    if(a==="go-on-join"){H.resetInlineProfile();casJoinCode="";casScreen="on-join";casRender();return}
    if(a==="make"){await casOnCreate();return}
    if(a==="join"){await casOnJoin();return}
    if(a==="on-leave"){await casOnLeave();return}
    if(a==="on-set-game"&&casHost&&casRoom){await update(casR("meta"),{casinoGame:btn.dataset.v||"blackjack"});return}
    if(a==="on-set-curr"&&casHost&&casRoom){await update(casR("meta"),{curr:casNormMode(btn.dataset.v)});return}
    if(a==="on-set-stack"&&casHost&&casRoom){
      const v=Math.max(10,Math.min(100000,Math.floor(+btn.dataset.v||500)));
      casStartStack=v;
      await update(casR("meta"),{startStack:v});return;
    }
    if(a==="on-start"&&casHost&&casRoom){await casHostOpenRound(null,true);return}
    if(a==="on-next"&&casHost&&casRoom){await casHostOpenRound(null,false);return}
    if(a==="on-reset-stacks"&&casHost&&casRoom){await casHostOpenRound(null,true);return}
    if(a==="on-tolobby"&&casHost&&casRoom){await update(casR("bgState"),{phase:"waiting"});return}
    if(a==="on-bet"){await casOnPlaceBet(btn.dataset.v||"");return}
    if(a==="on-go"&&casHost&&casRoom){await casOnSend({type:"start-round"});return}
    if(a==="on-bj-hit"){window.CHIF_SFX?.play("cardFlip");await casOnSend({type:"bj-hit"});return}
    if(a==="on-bj-stand"){window.CHIF_SFX?.play("soft");await casOnSend({type:"bj-stand"});return}
  }catch(err){
    casErr=err?.message||String(err);
    casRender();
  }
},true);



  return {
    id: "casino",
    kind: "cas",
    title: "Casino Royale",
    open: (arg) => {
      if(arg && CAS_GAME_META[arg]) casOpenGame(arg, false);
      else casOpenHub(arg || "games");
    },
    openHub: casOpenHub,
    openGame: casOpenGame,
    onSync: async (code, isHost) => { casRoom = code; casHost = isHost; return casOnSync(code, isHost); },
    stopAll: casStopAll,
    render: casRender,
    admTabHtml: casAdmTabHtml,
    getScreen: () => casScreen,
    getRoom: () => casRoom,
    isHost: () => casHost,
    retrySync: () => { if(casRoom && casSyncErr){ casSyncErr = false; casOnSync(casRoom, casHost); return true; } return false; },
    getOnlineTitle: () => "Casino · " + (CAS_GAME_META?.[casGame]?.name || "Royale"),
    getOfflineActivity: () => (casScreen && casScreen !== "hub") ? { status: "offline_game", gameName: "Casino Royale", room: "" } : null
  };

}
