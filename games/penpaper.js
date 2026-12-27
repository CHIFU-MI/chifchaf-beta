/* ============================================================================
   CHIFCHAF Lazy Game Module — penpaper (Phase 14 · v243)
   Loaded on demand via CHIF.loader.load('penpaper')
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

// ============================================================================
// PEN & PAPER CATEGORY HUB + SCATTERGORIES (OFFLINE & ONLINE · PAPER THEME)
// ============================================================================
const SC_CFG_KEY="chif_sc_cfg_v1";
const SC_LETTERS_20="ABCDEFGHIJKLMNOPRSTW".split("");
const SC_LETTERS_26="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const SC_DECKS=[
  {id:"classic1",ico:"📋",name:"Classic List 1",cats:[
    "Boy’s Name","Country","Animal","Something in a Kitchen","Movie Title","Fruit or Vegetable",
    "Famous Person","Thing That Is Cold","Band or Singer","Sport","Clothing Item","Reason to Be Late"
  ]},
  {id:"classic2",ico:"✏️",name:"Classic List 2",cats:[
    "Girl’s Name","City","Food You Eat With Hands","TV Show","Job / Occupation","Fictional Character",
    "Car Brand or Vehicle","Thing at the Beach","Board or Video Game","Body Part","Drink","Something You Shout"
  ]},
  {id:"student",ico:"🍻",name:"Student & Night Out",cats:[
    "Pub or Bar Item","Excuse for Skipping a Lecture","2 AM Takeaway Food","Song Everyone Screams Along To",
    "Thing in a Student Kitchen","Drink Order","Celebrity Crush","Bad First Date Idea",
    "Thing You Lose on a Night Out","App on Your Phone","Guilty Pleasure","Hangover Cure"
  ]},
  {id:"pop",ico:"🎬",name:"Pop Culture & Media",cats:[
    "Superhero or Villain","Video Game","Netflix / Streaming Show","Cartoon Character",
    "2000s–2020s Hit Song","Footballer or Athlete","Meme or Viral Trend","YouTuber or Streamer",
    "Book or Comic","Iconic Movie Title","Brand Logo","Musical Instrument"
  ]},
  {id:"food",ico:"🍕",name:"Food, Drink & Travel",cats:[
    "Breakfast Food","Dessert or Sweet","Pizza Topping","Holiday Destination",
    "Spicy Food","Thing in a Supermarket","Fast Food / Restaurant","Capital City",
    "Cold Drink","Street Food","Thing in a Suitcase","Snack"
  ]},
  {id:"chaos",ico:"🌶️",name:"Chaos & Unhinged",cats:[
    "Terrible Gift","Thing You Shouldn’t Say at a Wedding","Suspicious Thing to Buy at 3 AM","Ridiculous Superpower",
    "Instant Red Flag","Thing That Smells Weird","Crime You’d Definitely Get Caught For","Worst Band Name",
    "Thing Under Your Bed","Chaotic Pet Name","Awkward Text Message","Conspiracy Theory"
  ]}
];
const SC_GLUE_WORDS=new Set(["the","a","an","of","and","in","on","at","to","for","with","by","from","or","as","is"]);
const SC_AV_COLORS=["#f59e0b","#ef4444","#10b981","#3b82f6","#8b5cf6","#ec4899","#14b8a6","#f97316"];

let ppScreen="",ppErr="",scCustomOpen=false,scHowOpen=false;
let scCfg=(()=>{
  try{
    const s=JSON.parse(localStorage.getItem(SC_CFG_KEY)||"null");
    if(s&&typeof s==="object")return {
      deckId:typeof s.deckId==="string"?s.deckId:"classic1",
      catCount:[6,8,10,12].includes(+s.catCount)?+s.catCount:12,
      timerSec:[60,90,120,180].includes(+s.timerSec)?+s.timerSec:120,
      totalRounds:[1,3,5].includes(+s.totalRounds)?+s.totalRounds:3,
      letterPool:s.letterPool==="26"?"26":"20",
      allitBonus:s.allitBonus!==false,
      includeCustom:s.includeCustom!==false,
      customOnly:!!s.customOnly,
      customCats:Array.isArray(s.customCats)?s.customCats.filter(x=>typeof x==="string"&&x.trim()).slice(0,80):[],
      bestScore:+s.bestScore||0
    };
  }catch(_){}
  return {
    deckId:"classic1",catCount:12,timerSec:120,totalRounds:3,letterPool:"20",
    allitBonus:true,includeCustom:true,customOnly:false,customCats:[],bestScore:0
  };
})();
function scSaveCfg(){try{localStorage.setItem(SC_CFG_KEY,JSON.stringify(scCfg))}catch(_){}}
const scEsc=s=>CHIF.utils.esc(s);

let scOff=null,scOffTick=null,scOffRollTimer=null;
let scRoom="",scHost=false,scSyncErr=false,scJoinCode="",scBusy=false;
let scMeta={},scOnPlayers={},scOnState={},scOnAnswers={},scOnVotes={},scOnCustom={};
let scUn=[],scOnTick=null,scRollPreviewTimer=null,scDraftAnswers=[],scDraftRound=0,scDraftSubmitted=false,scSaveDebounce=null,scHostAutoLock=false;
let scRollDisplayLetter="S";

function scR(p){return ref(db,"rooms/"+scRoom+"/"+p)}
function scOnIds(){return Object.keys(scOnPlayers||{}).sort()}
function scOnName(id){return scOnPlayers[id]?.name||"Player"}

const SC_LETTERS_FA="ابپتجچحخدرزسشصعفقکگلمنوهی".split("");
function scNormAns(raw){
  let s=String(raw||"").trim().toLowerCase();
  s=s.replace(/آ/g,"ا").replace(/أ|إ/g,"ا").replace(/ك/g,"ک").replace(/ي|ى/g,"ی").replace(/ة/g,"ه");
  s=s.replace(/^(the|a|an|le|la|les|un|une|des|l['’])\s*/i,"");
  s=s.replace(/[^a-z0-9\u0600-\u06FF\s]/g," ").replace(/\s+/g," ").trim();
  return s;
}
function scStartsWithLetter(raw,letter){
  const n=scNormAns(raw);
  if(!n||!letter)return false;
  return n[0]===String(letter).toLowerCase()[0];
}
function scIsAlliteration(raw,letter){
  const n=scNormAns(raw);
  if(!n||!letter)return false;
  const ch=String(letter).toLowerCase()[0];
  const words=n.split(" ").filter(w=>w&&!SC_GLUE_WORDS.has(w));
  let hits=0;
  words.forEach(w=>{if(w[0]===ch)hits++});
  return hits>=2;
}
function scPickLetter(poolType,usedLetters){
  const isFaOff=(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"&&!scRoom);
  const pool=isFaOff?SC_LETTERS_FA:(poolType==="26"?SC_LETTERS_26:SC_LETTERS_20);
  const used=new Set(Array.isArray(usedLetters)?usedLetters:[]);
  const avail=pool.filter(l=>!used.has(l));
  const src=avail.length?avail:pool;
  return src[Math.random()*src.length|0];
}
function scShuffle(arr){return CHIF.utils.shuffle(arr);}
function scBuildCategoryList(deckId,catCount,customList,includeCustom,customOnly){
  const cleanCustom=[...new Set((customList||[]).map(x=>String(x||"").trim()).filter(Boolean))];
  let base=[];
  if(customOnly&&cleanCustom.length){
    base=scShuffle(cleanCustom);
  }else if(deckId==="shuffle"){
    const allBuilt=SC_DECKS.flatMap(d=>d.cats);
    const pool=includeCustom?[...cleanCustom,...allBuilt]:allBuilt;
    base=scShuffle([...new Set(pool)]);
  }else{
    const dk=SC_DECKS.find(d=>d.id===deckId)||SC_DECKS[0];
    base=[...dk.cats];
    if(includeCustom&&cleanCustom.length){
      const cShuf=scShuffle(cleanCustom);
      const takeCustom=cShuf.slice(0,Math.min(cShuf.length,Math.max(1,Math.min(catCount,Math.ceil(catCount*0.5)))));
      const rem=base.filter(x=>!takeCustom.some(c=>c.toLowerCase()===x.toLowerCase()));
      base=[...takeCustom,...rem];
    }
  }
  const out=base.slice(0,catCount);
  if(out.length<catCount){
    const fallback=scShuffle(SC_DECKS.flatMap(d=>d.cats)).filter(x=>!out.includes(x));
    while(out.length<catCount&&fallback.length)out.push(fallback.shift());
  }
  return out;
}
function scFmtClock(sec){
  const s=Math.max(0,Math.ceil(sec));
  const m=Math.floor(s/60),r=s%60;
  return m+":"+(r<10?"0":"")+r;
}

function scGradeCategory(roundNo,catIdx,letter,allitBonus,pIds,roundAnsMap,roundVotesMap,hostOverrides){
  const normCounts={};
  const rawById={};
  pIds.forEach(id=>{
    const arr=Array.isArray(roundAnsMap?.[id]?.answers)?roundAnsMap[id].answers:[];
    const txt=String(arr[catIdx]||"").trim();
    rawById[id]=txt;
    const norm=scNormAns(txt);
    if(norm&&scStartsWithLetter(txt,letter)){
      normCounts[norm]=(normCounts[norm]||0)+1;
    }
  });
  const catVotes=roundVotesMap?.[catIdx]||{};
  const majorityNeed=Math.max(1,Math.ceil(Math.max(1,pIds.length-1)/2));
  const rows={};
  pIds.forEach(id=>{
    const txt=rawById[id];
    const norm=scNormAns(txt);
    const startsOk=scStartsWithLetter(txt,letter);
    const isDup=Boolean(norm&&startsOk&&(normCounts[norm]||0)>1);
    const isAllit=Boolean(allitBonus&&startsOk&&scIsAlliteration(txt,letter));
    const vObj=catVotes[id]||{};
    const rejectVoters=Object.keys(vObj).filter(k=>vObj[k]&&pIds.includes(k)&&k!==id);
    const ovKey="r"+roundNo+"_"+catIdx+"_"+id;
    const override=hostOverrides?.[ovKey]||"";
    let status="blank",pts=0,reason="";
    if(!txt){
      status="blank";pts=0;reason="No answer";
    }else if(override==="allow"){
      status=isAllit?"bonus":"ok";pts=isAllit?2:1;reason="Host approved";
    }else if(override==="reject"){
      status="rej";pts=0;reason="Host rejected";
    }else if(!startsOk){
      status="rej";pts=0;reason="Doesn’t start with "+letter;
    }else if(isDup){
      status="dup";pts=0;reason="Duplicate answer";
    }else if(rejectVoters.length>=majorityNeed){
      status="rej";pts=0;reason="Challenged by group";
    }else{
      status=isAllit?"bonus":"ok";pts=isAllit?2:1;reason=isAllit?"Alliteration bonus!":"Unique";
    }
    rows[id]={id,txt,status,pts,reason,isDup,isAllit,startsOk,rejectVoters,majorityNeed,override};
  });
  return rows;
}

function scStopOffTimers(){
  if(scOffTick){clearInterval(scOffTick);scOffTick=null}
  if(scOffRollTimer){clearTimeout(scOffRollTimer);scOffRollTimer=null}
}
function scStopOnTimers(){
  if(scOnTick){clearInterval(scOnTick);scOnTick=null}
  if(scRollPreviewTimer){clearInterval(scRollPreviewTimer);scRollPreviewTimer=null}
  if(scSaveDebounce){clearTimeout(scSaveDebounce);scSaveDebounce=null}
}
function scStopOnline(){
  scStopOnTimers();
  scUn.forEach(u=>{try{u()}catch(_){}});scUn=[];
}
function ppMain(){
  scStopOffTimers();scStopOnline();
  if(typeof hmStopAll==="function")hmStopAll();
  if(typeof wsStopAll==="function")wsStopAll();
  if(typeof dbxStopAll==="function")dbxStopAll();
  if(typeof tqStopAll==="function")tqStopAll();
  scRoom="";scHost=false;scSyncErr=false;scMeta={};scOnPlayers={};scOnState={};scOnAnswers={};scOnVotes={};scOnCustom={};
  scOff=null;scCustomOpen=false;scHowOpen=false;ppScreen="";ppErr="";
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else CHIF.nav.goHome();
}
function ppOpenHub(){
  ppMain();
}
function scOpenGame(){
  scStopOffTimers();scStopOnline();
  ppErr="";scCustomOpen=false;scHowOpen=false;ppScreen="sc-start";ppRender();
}

// ---------- OFFLINE SCATTERGORIES ----------
function scOffStartMatch(){
  scStopOffTimers();
  scOff={
    round:1,totalRounds:scCfg.totalRounds,timerSec:scCfg.timerSec,allitBonus:scCfg.allitBonus,
    usedLetters:[],letter:"",categories:[],answers:[],grades:[],totalScore:0,roundHistory:[],
    phase:"rolling",paused:false,remMs:scCfg.timerSec*1000,lastTickTs:0
  };
  ppScreen="sc-off-game";
  scOffBeginRound();
}
function scOffBeginRound(){
  if(!scOff)return;
  scStopOffTimers();
  const letter=scPickLetter(scCfg.letterPool,scOff.usedLetters);
  scOff.usedLetters.push(letter);
  scOff.letter=letter;
  scOff.categories=scBuildCategoryList(scCfg.deckId,scCfg.catCount,scCfg.customCats,scCfg.includeCustom,scCfg.customOnly);
  scOff.answers=scOff.categories.map(()=>"");
  scOff.grades=scOff.categories.map(()=>"auto");
  scOff.phase="rolling";scOff.paused=false;scOff.remMs=scOff.timerSec*1000;
  scRollDisplayLetter=letter;
  ppRender();
  let spins=0;
  const pool=scCfg.letterPool==="26"?SC_LETTERS_26:SC_LETTERS_20;
  const spinStep=()=>{
    if(!scOff||scOff.phase!=="rolling")return;
    spins++;
    if(spins>=10){
      scRollDisplayLetter=scOff.letter;
      if(window.CHIF_SFX)window.CHIF_SFX.play("diceLand");
      scOff.phase="writing";scOff.lastTickTs=Date.now();
      ppRender();scOffStartTick();return;
    }
    scRollDisplayLetter=pool[Math.random()*pool.length|0];
    if(window.CHIF_SFX)window.CHIF_SFX.play("diceTick");
    const el=document.getElementById("sc-roll-letter");
    if(el)el.textContent=scRollDisplayLetter;
    scOffRollTimer=setTimeout(spinStep,95+spins*14);
  };
  scOffRollTimer=setTimeout(spinStep,90);
}
function scOffStartTick(){
  if(scOffTick)clearInterval(scOffTick);
  let lastWhole=-1;
  scOffTick=setInterval(()=>{
    if(!scOff||scOff.phase!=="writing"||scOff.paused)return;
    const now=Date.now();
    const dt=Math.max(0,now-(scOff.lastTickTs||now));
    scOff.lastTickTs=now;
    scOff.remMs=Math.max(0,scOff.remMs-dt);
    const secLeft=Math.ceil(scOff.remMs/1000);
    if(secLeft!==lastWhole&&secLeft<=10&&secLeft>0){
      lastWhole=secLeft;
      if(window.CHIF_SFX)window.CHIF_SFX.play("soft");
    }
    scUpdateLiveClockDom(scOff.remMs,scOff.timerSec*1000);
    if(scOff.remMs<=0){
      scStopOffTimers();
      if(window.CHIF_SFX)window.CHIF_SFX.play("alarm");
      if(navigator.vibrate)try{navigator.vibrate([80,40,120])}catch(_){}
      scOffFinishWriting();
    }
  },200);
}
function scOffFinishWriting(){
  if(!scOff)return;
  scStopOffTimers();
  scOff.phase="review";
  scOff.grades=scOff.answers.map(raw=>{
    const t=String(raw||"").trim();
    if(!t)return "blank";
    if(!scStartsWithLetter(t,scOff.letter))return "rej";
    return (scOff.allitBonus&&scIsAlliteration(t,scOff.letter))?"bonus":"ok";
  });
  ppRender();
}
function scOffRoundPoints(){
  if(!scOff)return 0;
  return scOff.grades.reduce((s,g)=>s+(g==="bonus"?2:g==="ok"?1:0),0);
}
function scOffCommitRound(){
  if(!scOff)return;
  const pts=scOffRoundPoints();
  scOff.totalScore+=pts;
  scOff.roundHistory.push({round:scOff.round,letter:scOff.letter,pts,max:scOff.categories.length});
  if(scOff.totalScore>scCfg.bestScore){scCfg.bestScore=scOff.totalScore;scSaveCfg()}
  if(scOff.round>=scOff.totalRounds){
    scOff.phase="over";
    if(window.CHIF_SFX)window.CHIF_SFX.play("win");
    ppRender();
  }else{
    scOff.round++;
    scOffBeginRound();
  }
}

function scUpdateLiveClockDom(remMs,totalMs){
  const el=document.getElementById("sc-timer-val");
  const bar=document.getElementById("sc-timer-bar");
  const sec=Math.max(0,remMs/1000);
  if(el){
    el.textContent="⏱ "+scFmtClock(sec);
    el.classList.toggle("warn",sec<=20&&sec>10);
    el.classList.toggle("urgent",sec<=10);
  }
  if(bar){
    const pct=totalMs>0?Math.max(0,Math.min(100,(remMs/totalMs)*100)):0;
    bar.style.width=pct.toFixed(1)+"%";
  }
}

// ---------- ONLINE SCATTERGORIES (FIREBASE) ----------
async function scOnCreate(){
  if(scBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  scBusy=true;ppRender();
  try{
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  const meta={
    hostUid:H.uid,gameType:"scattergories",
    deckId:scCfg.deckId||"classic1",catCount:scCfg.catCount||12,
    timerSec:scCfg.timerSec||120,totalRounds:scCfg.totalRounds||3,
    letterPool:scCfg.letterPool||"20",allitBonus:scCfg.allitBonus!==false,
    includeCustom:scCfg.includeCustom!==false,customOnly:!!scCfg.customOnly
  };
  try{
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/scState"),{hostUid:H.uid,phase:"waiting",round:0});
    if(scCfg.customCats.length){
      const initCustom={};
      scCfg.customCats.slice(0,25).forEach((txt,idx)=>{
        initCustom["c_init_"+idx]={text:txt,by:p.name||"Host",byUid:H.uid,ts:Date.now()};
      });
      await set(ref(db,"rooms/"+code+"/scCustom"),initCustom);
    }
  }catch(e){
    scRoom="";scHost=false;
    if(/permission/i.test(e?.message||"")){
      throw Error("Permission denied — publish Firebase_database_rules_v15.json in Firebase Console → Realtime Database → Rules, then try again.");
    }
    throw e;
  }
  scHost=true;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("scattergories",code,true,p);
  await scOnSync(code,true);
  }finally{scBusy=false;if(ppScreen==="sc-on-create")ppRender();}
}

async function scOnJoin(){
  if(scBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  scBusy=true;ppRender();
  try{
  const p=await getProfile();
  const code=(document.getElementById("sc-code")?.value||scJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  const m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="scattergories")throw Error("That Scattergories room was not found.");
  scRoom=code;
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st;
  try{st=await get(ref(db,"rooms/"+code+"/scState"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));scRoom="";throw e}
  if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));scRoom="";throw Error("That room has closed.")}
  scHost=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("scattergories",code,false,p);
  await scOnSync(code,false);
  }finally{scBusy=false;if(ppScreen==="sc-on-join")ppRender();}
}

async function scOnLeave(){
  const wasHost=scHost,rCode=scRoom;
  clearSession();stopPresence();scStopOnline();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/scState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  ppMain();
}

async function scOnSync(code,isHost){
  scStopOnline();
  scRoom=code;scHost=isHost;scSyncErr=false;ppErr="";scCustomOpen=false;scHowOpen=false;
  scDraftAnswers=[];scDraftRound=0;scDraftSubmitted=false;
  ppScreen="sc-on-lobby";

  scUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="scattergories"){ppMain();return}
    scMeta=s.val()||{};
    if(ppScreen==="sc-on-lobby")queueDraw("pp",ppRender);
  },e=>{ppErr="Room settings sync failed: "+e.message;queueDraw("pp",ppRender)}));

  scUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    scOnPlayers=chifActivePlayersMap(s.val());
    if(scOnState.phase==="writing"){
      scUpdateOnlineDonePill();
      if(scRoom)chifFailoverRun("sc:"+code,scHost,false,()=>scOnCheckHostAuto());
    }else queueDraw("pp",ppRender);
  },e=>{ppErr="Player list sync failed: "+e.message;queueDraw("pp",ppRender)}));

  scUn.push(onValue(ref(db,"rooms/"+code+"/scCustom"),s=>{
    scOnCustom=s.val()||{};
    if(ppScreen==="sc-on-lobby"||scCustomOpen)queueDraw("pp",ppRender);
  },()=>{}));

  scUn.push(onValue(ref(db,"rooms/"+code+"/scAnswers"),s=>{
    scOnAnswers=s.val()||{};
    if(scOnState.phase==="writing"){
      scUpdateOnlineDonePill();
      if(scRoom)chifFailoverRun("sc:"+code,scHost,false,()=>scOnCheckHostAuto());
    }else if(scOnState.phase==="review"||scOnState.phase==="scores"||scOnState.phase==="finished"){
      queueDraw("pp",ppRender);
    }
  },()=>{}));

  scUn.push(onValue(ref(db,"rooms/"+code+"/scVotes"),s=>{
    scOnVotes=s.val()||{};
    if(scOnState.phase==="review")queueDraw("pp",ppRender);
  },()=>{}));

  scUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    if(!s.exists()){ppScreen="sc-on-lobby";queueDraw("pp",ppRender);return}
    const prev=scOnState||{};
    const st=s.val()||{};
    scOnState=st;
    if(st.phase==="closed"){
      remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(scRoom===code)ppMain()});
      return;
    }
    if(st.phase==="waiting"){
      scStopOnTimers();ppScreen="sc-on-lobby";queueDraw("pp",ppRender);return;
    }
    ppScreen="sc-on-game";
    const rnd=+st.round||1;
    if(rnd!==scDraftRound){
      scDraftRound=rnd;
      const cats=Array.isArray(st.categories)?st.categories:[];
      const existing=scOnAnswers?.[rnd]?.[H.uid]?.answers;
      scDraftAnswers=cats.map((_,i)=>Array.isArray(existing)&&existing[i]?String(existing[i]):"");
      scDraftSubmitted=Boolean(scOnAnswers?.[rnd]?.[H.uid]?.done);
    }
    if(st.phase==="rolling"){
      if(prev.phase!=="rolling"||prev.rollTs!==st.rollTs)scStartOnlineRollVisual(st.letter||"S");
      queueDraw("pp",ppRender);return;
    }
    if(scRollPreviewTimer){clearInterval(scRollPreviewTimer);scRollPreviewTimer=null}
    if(st.phase==="writing"){
      if(prev.phase!=="writing"||prev.round!==st.round){
        if(window.CHIF_SFX)window.CHIF_SFX.play("diceLand");
        scStartOnlineTick();
        queueDraw("pp",ppRender);
      }else scUpdateOnlineDonePill();
      return;
    }
    scStopOnTimers();
    if(prev.phase==="writing"&&st.phase==="review"){
      if(window.CHIF_SFX)window.CHIF_SFX.play("alarm");
    }else if(st.phase==="finished"&&prev.phase!=="finished"){
      if(window.CHIF_SFX)window.CHIF_SFX.play("win");
      if(typeof chifRewardFromScoreMap==="function")chifRewardFromScoreMap("sc_"+code+"_"+(st.round||1),st.scores||{},Object.keys(scOnPlayers||{}),"Scattergories");
    }
    queueDraw("pp",ppRender);
  },e=>{scSyncErr=true;ppErr="Game sync failed: "+e.message;queueDraw("pp",ppRender)}));
}

function scStartOnlineRollVisual(targetLetter){
  if(scRollPreviewTimer)clearInterval(scRollPreviewTimer);
  const pool=scMeta.letterPool==="26"?SC_LETTERS_26:SC_LETTERS_20;
  scRollDisplayLetter=pool[Math.random()*pool.length|0];
  scRollPreviewTimer=setInterval(()=>{
    scRollDisplayLetter=pool[Math.random()*pool.length|0];
    if(window.CHIF_SFX)window.CHIF_SFX.play("diceTick");
    const el=document.getElementById("sc-roll-letter");
    if(el)el.textContent=scRollDisplayLetter;
  },120);
}

function scUpdateOnlineDonePill(){
  const el=document.getElementById("sc-done-pill");
  if(!el||!scOnState.round)return;
  const ids=scOnIds();
  const rndMap=scOnAnswers?.[scOnState.round]||{};
  const doneCnt=ids.filter(id=>rndMap[id]?.done).length;
  el.textContent="✓ "+doneCnt+"/"+ids.length+" locked in";
}

function scStartOnlineTick(){
  if(scOnTick)clearInterval(scOnTick);
  let lastWhole=-1,autoSent=false;
  scOnTick=setInterval(()=>{
    if(!scRoom||scOnState.phase!=="writing")return;
    const endsAt=+scOnState.endsAt||0;
    const totalMs=((+scOnState.timerSec)||120)*1000;
    const remMs=Math.max(0,endsAt-Date.now());
    const secLeft=Math.ceil(remMs/1000);
    if(secLeft!==lastWhole&&secLeft<=10&&secLeft>0){
      lastWhole=secLeft;
      if(window.CHIF_SFX)window.CHIF_SFX.play("soft");
    }
    scUpdateLiveClockDom(remMs,totalMs);
    if(remMs<=0&&!autoSent){
      autoSent=true;
      scOnSaveMyAnswers(true).catch(()=>{});
      if(scHost)setTimeout(()=>{scOnCheckHostAuto(true)},1150);
    }
  },220);
}

async function scOnSaveMyAnswers(markDone){
  if(!scRoom||!scOnState.round||scOnState.phase!=="writing")return;
  const rnd=+scOnState.round;
  const cats=Array.isArray(scOnState.categories)?scOnState.categories:[];
  const clean=cats.map((_,i)=>String(scDraftAnswers[i]||"").trim().slice(0,64));
  if(markDone)scDraftSubmitted=true;
  await set(scR("scAnswers/"+rnd+"/"+H.uid),{answers:clean,done:Boolean(markDone),ts:Date.now()});
  if(markDone){
    if(window.CHIF_SFX)window.CHIF_SFX.play("chip");
    queueDraw("pp",ppRender);
  }
}

async function scOnStartRound(isFresh){
  if(!scHost||!scRoom)return;
  const ids=scOnIds();
  if(ids.length<1)throw Error("Waiting for players to join.");
  const nextRound=isFresh?1:((+scOnState.round||0)+1);
  const totalRounds=[1,3,5].includes(+scMeta.totalRounds)?+scMeta.totalRounds:3;
  const catCount=[6,8,10,12].includes(+scMeta.catCount)?+scMeta.catCount:12;
  const timerSec=[60,90,120,180].includes(+scMeta.timerSec)?+scMeta.timerSec:120;
  const usedLetters=isFresh?[]:(Array.isArray(scOnState.usedLetters)?[...scOnState.usedLetters]:[]);
  const letter=scPickLetter(scMeta.letterPool||"20",usedLetters);
  usedLetters.push(letter);
  const roomCustom=Object.values(scOnCustom||{}).map(x=>x?.text).filter(Boolean);
  const categories=scBuildCategoryList(
    scMeta.deckId||"classic1",catCount,roomCustom,scMeta.includeCustom!==false,!!scMeta.customOnly
  );
  const scores={};
  ids.forEach(id=>{scores[id]=isFresh?0:(+scOnState.scores?.[id]||0)});
  const now=Date.now();
  await Promise.all([
    remove(scR("scAnswers/"+nextRound)),
    remove(scR("scVotes/"+nextRound))
  ]);
  await set(scR("scState"),{
    hostUid:H.uid,phase:"rolling",round:nextRound,totalRounds,letter,usedLetters,categories,
    timerSec,allitBonus:scMeta.allitBonus!==false,reviewCatIdx:0,scores,roundScores:{},hostOverrides:{},rollTs:now
  });
  setTimeout(async()=>{
    if(!scHost||!scRoom||scOnState.phase!=="rolling"||scOnState.rollTs!==now)return;
    const t0=Date.now();
    try{await update(scR("scState"),{phase:"writing",startedAt:t0,endsAt:t0+timerSec*1000})}catch(_){}
  },1850);
}

async function scOnCheckHostAuto(forceEnd=false){
  if(!scRoom||scOnState.phase!=="writing"||scHostAutoLock)return;
  const ids=scOnIds();
  if(!ids.length)return;
  const rnd=+scOnState.round||1;
  const rndMap=scOnAnswers?.[rnd]||{};
  const allDone=ids.every(id=>Boolean(rndMap[id]?.done));
  const expired=Date.now()>=(+scOnState.endsAt||0)+950;
  if(!allDone&&!expired&&!forceEnd)return;
  scHostAutoLock=true;
  try{
    if(!scDraftSubmitted)await scOnSaveMyAnswers(true);
    await update(scR("scState"),{phase:"review",reviewCatIdx:0});
  }finally{
    setTimeout(()=>{scHostAutoLock=false},500);
  }
}

async function scOnToggleChallenge(catIdx,targetUid){
  if(!scRoom||scOnState.phase!=="review"||targetUid===H.uid)return;
  const rnd=+scOnState.round||1;
  const cur=Boolean(scOnVotes?.[rnd]?.[catIdx]?.[targetUid]?.[H.uid]);
  const vRef=scR("scVotes/"+rnd+"/"+catIdx+"/"+targetUid+"/"+H.uid);
  if(cur)await remove(vRef);
  else await set(vRef,true);
  if(window.CHIF_SFX)window.CHIF_SFX.play("soft");
}

async function scOnHostOverride(catIdx,targetUid,mode){
  if(!scHost||!scRoom||scOnState.phase!=="review")return;
  const rnd=+scOnState.round||1;
  const key="r"+rnd+"_"+catIdx+"_"+targetUid;
  const cur=scOnState.hostOverrides?.[key]||"";
  const nextVal=cur===mode?null:mode;
  await set(scR("scState/hostOverrides/"+key),nextVal);
  if(window.CHIF_SFX)window.CHIF_SFX.play("chip");
}

async function scOnFinishReview(){
  if(!scHost||!scRoom||scOnState.phase!=="review")return;
  const rnd=+scOnState.round||1;
  const cats=Array.isArray(scOnState.categories)?scOnState.categories:[];
  const ids=scOnIds();
  const rndAns=scOnAnswers?.[rnd]||{};
  const rndVotes=scOnVotes?.[rnd]||{};
  const overrides=scOnState.hostOverrides||{};
  const roundScores={};
  ids.forEach(id=>roundScores[id]=0);
  cats.forEach((_,ci)=>{
    const graded=scGradeCategory(rnd,ci,scOnState.letter,scOnState.allitBonus!==false,ids,rndAns,rndVotes,overrides);
    ids.forEach(id=>{roundScores[id]+=(graded[id]?.pts||0)});
  });
  const totalScores={};
  ids.forEach(id=>{totalScores[id]=(+scOnState.scores?.[id]||0)+roundScores[id]});
  const isFinal=rnd>=(+scOnState.totalRounds||3);
  await update(scR("scState"),{phase:isFinal?"finished":"scores",scores:totalScores,roundScores});
}

function ppMount(body,extraModal=""){
  const inOnline=Boolean(scRoom&&(ppScreen==="sc-on-lobby"||ppScreen==="sc-on-game"));
  const isHm=ppScreen.startsWith("hm-");
  const isWs=ppScreen.startsWith("ws-");
  const isDbx=ppScreen.startsWith("dbx-");
  const isTq=ppScreen.startsWith("tq-");
  const title=ppScreen==="hub"?"📝 Pen & Paper":(isHm?"✍️ Hangman":(isWs?"⚓ Warships":(isDbx?"🟦 Dots & Boxes":(isTq?"❓ 20 Questions":"📋 Scattergories"))));
  const howBtn=ppScreen!=="hub"?'<button type="button" class="chip" data-pp="how-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? Rules</button>':"";
  const hmKey=isHm?(hmRoom?(":"+(hmOnState.phase||"")+":"+(hmOnState.round||0)):(hmOff?(":"+hmOff.phase+":"+hmOff.round):"")):"";
  const wsKey=isWs?(wsRoom?(":"+(wsOnState.phase||"")+":"+(wsOnState.round||0)+":"+wsViewTab):(wsOff?(":"+wsOff.phase+":"+wsOff.viewTab):"")):"";
  const dbxKey="";
  const tqKey=isTq?(tqRoom?(":"+(tqOnState.phase||"")+":"+(tqOnState.round||0)+":"+(tqOnState.qUsed||0)+":"+(tqOnState.pending?1:0)):""):"";
  const key="pp:"+ppScreen+(inOnline?(":"+(scOnState.phase||"")+":"+(scOnState.round||0)+":"+(scOnState.reviewCatIdx||0)):(isHm?hmKey:(isWs?wsKey:(isDbx?dbxKey:(isTq?tqKey:(scOff?(":"+scOff.phase+":"+scOff.round):""))))));
  renderToApp(key,
    '<div class="row b-page-head"><button type="button" class="ib" data-pp="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">'+title+'</h2><span style="flex:1"></span>'+howBtn+'<button type="button" class="chip" data-pp="home" style="white-space:nowrap;flex:none">Home</button></div>'
    +'<div class="b-flow">'
    +(ppErr?'<div class="idg-error">'+scEsc(ppErr)+'</div>':'')
    +body
    +'</div>'
    +extraModal
    +(scCustomOpen?scCustomModalHtml():"")
    +(scHowOpen?scHowModalHtml():"")
    +'<p class="idg-small" style="text-align:center;margin-top:14px">Pen &amp; Paper · '+BUILD+'</p>'
  );
}

function scHowModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    if(ppScreen.startsWith("dbx-")){
      return '<div class="idg-modal" data-pp="how-close" data-i18n-skip="1"><div class="idg-modal-box">'
        +'<div class="row"><h2>🟦 آموزش بازی نقطه و خط</h2><button type="button" class="chip" data-pp="how-close">بستن</button></div>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۱. یک خط بکش:</b> روی فضای خط‌چین بین دو نقطه کنار هم بزن تا خطت کشیده شود.</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۲. مربع ببند و جایزه بگیر:</b> اگر ضلع چهارم مربعی را ببندی، آن مربع مال تو می‌شود و یک <b>نوبت اضافه فوری</b> می‌گیری!</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۳. ترفند برد:</b> تا مجبور نشدی ضلع سوم مربعی را نکش، وگرنه حریفت می‌تواند یک زنجیره کامل از مربع‌ها را پشت هم بگیرد!</p>'
        +'</div></div>';
    }
    if(ppScreen.startsWith("tq-")){
      return '<div class="idg-modal" data-pp="how-close" data-i18n-skip="1"><div class="idg-modal-box">'
        +'<div class="row"><h2>❓ آموزش بازی بیست سؤالی</h2><button type="button" class="chip" data-pp="how-close">بستن</button></div>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۱. یک چیز مخفی انتخاب کن:</b> یک نفر کلمه‌ای (شخص، مکان، غذا، فیلم یا حیوان) را مخفیانه می‌نویسد.</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۲. تا ۲۰ سؤال بپرس:</b> بقیه سؤال‌های بله/خیر می‌پرسند یا مستقیم حدس می‌زنند و از روی <b>دماسنج نزدیکی</b> می‌فهمند چقدر نزدیک شده‌اند!</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۳. مُهر جواب بزن:</b> صاحب کلمه با ۵ مُهر <b>🤬 اصلاً!</b>، <b>❌ نه</b>، <b>🤔 شاید</b>، <b>🔥 نزدیکه!</b> یا <b>✅ آره!</b> جواب می‌دهد.</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۴. امتیازدهی:</b> حدس درست <b>+۲ امتیاز</b> (در ۱۰ سؤال اول +۱ امتیاز سرعت!). اگر کسی نتواند حدس بزند، صاحب کلمه <b>+۳ امتیاز</b> می‌گیرد!</p>'
        +'</div></div>';
    }
    if(ppScreen.startsWith("hm-")){
      return '<div class="idg-modal" data-pp="how-close" data-i18n-skip="1"><div class="idg-modal-box">'
        +'<div class="row"><h2>✍️ آموزش بازی حدس کلمه (دار)</h2><button type="button" class="chip" data-pp="how-close">بستن</button></div>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۱. کلمه مخفی را حدس بزن:</b> حروف را روی صفحه‌کلید بزن تا جای خالی کلمه پر شود.</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۲. مراقب جان‌هایت باش:</b> هر حرف اشتباه یک خط به نقاشی اضافه می‌کند. قبل از تمام شدن فرصت‌ها کلمه را کامل کن!</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۳. آفلاین و آنلاین:</b> هم می‌توانی تک‌نفره رکورد بزنی، هم نوبتی کلمه دلخواه بنویسی و هم آنلاین با جمع بازی کنی!</p>'
        +'</div></div>';
    }
    if(ppScreen.startsWith("ws-")){
      return '<div class="idg-modal" data-pp="how-close" data-i18n-skip="1"><div class="idg-modal-box">'
        +'<div class="row"><h2>⚓ آموزش بازی نبرد ناوها</h2><button type="button" class="chip" data-pp="how-close">بستن</button></div>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۱. ناوگانت را بچین:</b> هر ۵ کشتی را افقی یا عمودی روی صفحه شطرنجی خودت بچین (یا دکمه چیدمان خودکار را بزن).</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۲. به کشتی‌های حریف شلیک کن:</b> به نوبت روی رادار دشمن بزن. علامت قرمز <b>✕</b> یعنی اصابت و دایره آبی یعنی خطا رفت!</p>'
        +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۳. اولین کسی که هر ۵ کشتی حریف را غرق کند برنده است!</b></p>'
        +'</div></div>';
    }
    return '<div class="idg-modal" data-pp="how-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>📋 آموزش بازی اسم و فامیل</h2><button type="button" class="chip" data-pp="how-close">بستن</button></div>'
      +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۱. تاسِ حرف بریز:</b> یک حرف تصادفی انتخاب می‌شود و تایمر شروع به کار می‌کند.</p>'
      +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۲. جدول را پر کن:</b> برای هر موضوع کلمه‌ای بنویس که با همان حرف شروع شود!</p>'
      +'<p class="idg-small" style="line-height:1.65;margin:8px 0"><b>۳. خط زدن تکراری‌ها:</b> جواب‌های تکراری بین بازیکنان خط می‌خورند (۰ امتیاز) و هر جواب منحصربه‌فرد <b>+۱ امتیاز</b> دارد!</p>'
      +'</div></div>';
  }
  if(ppScreen.startsWith("dbx-")){
    return '<div class="idg-modal" data-pp="how-close"><div class="idg-modal-box">'
      +'<div class="row"><h2>🟦 How to Play Dots &amp; Boxes</h2><button type="button" class="chip" data-pp="how-close">Close</button></div>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>1. Draw one ink line:</b> Tap any dashed gap between two adjacent dots to claim that edge in your pen colour.</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>2. Close boxes for bonus turns:</b> Placing the 4th side of any square stamps it with your initial and gives you an <b>immediate extra turn</b>!</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>3. Chain combos:</b> Avoid drawing the 3rd side of a box unless you have to — otherwise your rival can sweep a whole chain of boxes in one turn. Most boxes when the grid fills wins!</p>'
      +'</div></div>';
  }
  if(ppScreen.startsWith("tq-")){
    return '<div class="idg-modal" data-pp="how-close"><div class="idg-modal-box">'
      +'<div class="row"><h2>❓ How to Play 20 Questions</h2><button type="button" class="chip" data-pp="how-close">Close</button></div>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>1. Hide a secret:</b> One player is the <b>Thinker</b> and secretly writes down a person, place, object, movie, animal, or anything (kept hidden from everyone else!).</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>2. Ask up to 20 questions:</b> Guessers ask yes/no questions or fire a <b>Direct Guess</b>. Watch the <b>Heat Meter</b> climb as you get warmer!</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>3. Stamp the verdict:</b> The Thinker stamps each question with <b>🤬 Hell No</b>, <b>❌ No</b>, <b>🤔 Maybe</b>, <b>🔥 Close</b>, or <b>✅ Yes</b> — or hits <b>🏆 Correct!</b> the moment someone nails it!</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>4. Scoring:</b> Solving earns the guesser <b>+2 pts</b> (+1 Speed Bonus if solved in 10 or fewer!). Stumping the room earns the Thinker <b>+3 pts</b>.</p>'
      +'</div></div>';
  }
  if(ppScreen.startsWith("hm-")){
    return '<div class="idg-modal" data-pp="how-close"><div class="idg-modal-box">'
      +'<div class="row"><h2>✍️ How to Play Hangman</h2><button type="button" class="chip" data-pp="how-close">Close</button></div>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>1. Guess the hidden word:</b> Tap letters on the notebook keyboard (or type on your keyboard) to fill in the ink blanks.</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>2. Beat the gallows:</b> Every wrong letter draws the next ink stroke on the gallows. Finish the word before the drawing completes!</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>3. Offline Solo &amp; Pass-Play:</b> Build a Solo win streak across 8 packs, or play Pass &amp; Play where each player secretly sets a word + hint.</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>4. Online Rooms (2–10P):</b> Play with Rotating Word Setters or Auto Wordmaster. Correct letters earn +1 pt &amp; keep your turn; solving the full word earns +3 pts; stumping everyone earns the Setter +3 pts!</p>'
      +'</div></div>';
  }
  if(ppScreen.startsWith("ws-")){
    return '<div class="idg-modal" data-pp="how-close"><div class="idg-modal-box">'
      +'<div class="row"><h2>⚓ How to Play Warships</h2><button type="button" class="chip" data-pp="how-close">Close</button></div>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>1. Deploy your fleet:</b> Place all 5 warships horizontally or vertically on your blue graph-paper sea grid (or tap Randomise).</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>2. Hunt enemy ships:</b> Take turns tapping coordinates on the Enemy Radar to fire. Red <b>✕</b> = Direct Hit, Blue <b>•</b> = Splash Miss, <b>☠</b> = Ship Sunk!</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>3. Streak Shot rule:</b> When Streak Shot is ON, scoring a hit lets you fire again immediately until you miss or sink the fleet!</p>'
      +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>4. Sink all 5 vessels:</b> First Admiral to sink the entire enemy fleet wins the naval battle!</p>'
      +'</div></div>';
  }
  return '<div class="idg-modal" data-pp="how-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>📋 How to Play Scattergories</h2><button type="button" class="chip" data-pp="how-close">Close</button></div>'
    +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>1. Roll the 20-letter die:</b> Every round gives everyone one starting letter and a ruled list of categories.</p>'
    +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>2. Beat the clock:</b> Write a creative answer for each category starting with that letter (leading <i>The / A / An</i> are ignored, so <i>The Beatles</i> counts for <b>B</b>).</p>'
    +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>3. Cross out duplicates:</b> If two players write the same answer, both get crossed out in red ink (<b>0 pts</b>). Unique valid answers score <b>+1 pt</b>!</p>'
    +'<p class="idg-small" style="line-height:1.55;margin:8px 0"><b>4. Bonus &amp; Challenges:</b> Double-letter alliteration (like <i>Peter Parker</i> for <b>P</b>) earns <b>★ +2 pts</b> when enabled. Tap <b>🚩 Challenge</b> during review to dispute sneaky answers!</p>'
    +'</div></div>';
}

function scCustomModalHtml(){
  const isOnlineLobby=Boolean(scRoom&&ppScreen==="sc-on-lobby");
  const listHtml=isOnlineLobby
    ? (()=>{
        const entries=Object.entries(scOnCustom||{}).sort((a,b)=>(+b[1]?.ts||0)-(+a[1]?.ts||0));
        if(!entries.length)return '<p class="idg-small" style="text-align:center;padding:12px 0">No custom categories in this room yet. Drop some above!</p>';
        return entries.map(([cid,item])=>'<div class="sc-custom-item"><span>'+scEsc(item?.text||"")+' <span class="sc-custom-by">· '+scEsc(item?.by||"Player")+'</span></span>'
          +((scHost||item?.byUid===H.uid)?'<button type="button" class="ib" style="width:32px;height:32px;min-height:32px;font-size:14px" data-pp="on-del-custom" data-v="'+scEsc(cid)+'">✕</button>':'')
          +'</div>').join("");
      })()
    : (()=>{
        if(!scCfg.customCats.length)return '<p class="idg-small" style="text-align:center;padding:12px 0">No custom categories saved yet. Add your own inside jokes or topics above!</p>';
        return scCfg.customCats.map((txt,i)=>'<div class="sc-custom-item"><span>'+scEsc(txt)+'</span><button type="button" class="ib" style="width:32px;height:32px;min-height:32px;font-size:14px" data-pp="del-custom" data-i="'+i+'">✕</button></div>').join("");
      })();

  return '<div class="idg-modal" data-pp="custom-close"><div class="idg-modal-box">'
    +'<div class="row"><h2>✏️ Custom Categories</h2><button type="button" class="chip" data-pp="custom-close">Done</button></div>'
    +'<p class="idg-small" style="margin:4px 0 10px">'+(isOnlineLobby?'Everyone in the room can add categories to the live deck! Separate multiple with commas or new lines.':'Add your own custom categories! Separate multiple with commas or new lines — saved on your phone & auto-loaded when you host online.')+'</p>'
    +'<textarea id="sc-custom-input" rows="3" placeholder="e.g. Things Ethan says, Reading pubs, Bad excuses…" style="width:100%;padding:10px 12px;border-radius:12px;border:1.5px solid #ffffff26;background:var(--card2);color:var(--tx);font-size:14px;resize:vertical"></textarea>'
    +'<div class="row" style="margin:8px 0 12px"><button type="button" class="btn" style="margin:0;flex:1" data-pp="'+(isOnlineLobby?'on-add-custom':'add-custom')+'">+ Add Categories</button>'
    +(!isOnlineLobby&&scCfg.customCats.length?'<button type="button" class="btn ghost" style="margin:0;width:auto;padding:0 14px" data-pp="clear-custom">Clear All</button>':'')
    +'</div>'
    +'<div style="max-height:240px;overflow-y:auto">'+listHtml+'</div>'
    +'</div></div>';
}

function scClipboardWrap(innerHtml){
  return '<div class="sc-clipboard">'
    +'<div class="sc-clip-wrap"><div class="sc-clip-ring"></div><div class="sc-clip-bar"></div></div>'
    +'<div class="sc-sheet">'
    +'<div class="sc-sheet-holes"><span></span><span></span><span></span></div>'
    +'<div class="sc-sheet-inner">'+innerHtml+'</div>'
    +'</div></div>';
}

function scDieHtml(letter,opts={}){
  const cls="sc-die"+(opts.rolling?" rolling":"")+(opts.clickable?" clickable":"");
  const tag=opts.clickable?"button":"div";
  const attrs=opts.clickable?' type="button" data-pp="'+scEsc(opts.act||"off-reroll")+'" title="Roll new letter"':"";
  return '<'+tag+' class="'+cls+'"'+attrs+'><div class="sc-die-poly"><div class="sc-die-inner"><span class="sc-die-letter" id="'+(opts.id||"sc-die-ltr")+'">'+scEsc(letter||"?")+'</span></div></div></'+tag+'>';
}

function ppRender(){
  if(!ppScreen)return;
  if(ppScreen.startsWith("hm-")&&typeof hmRender==="function"){hmRender();return}
  if(ppScreen.startsWith("ws-")&&typeof wsRender==="function"){wsRender();return}
  if(ppScreen.startsWith("dbx-")&&typeof dbxRender==="function"){dbxRender();return}
  if(ppScreen.startsWith("tq-")&&typeof tqRender==="function"){tqRender();return}

  if(ppScreen==="hub"){
    const pItems=admGetVisibleSectionItems("penPaper");
    ppMount(
      chifNovaHubHeroHtml({artKey:"penPaper",fallbackIco:"📝",kicker:"NOTEBOOK CLASSICS · OFFLINE & ONLINE",title:"Pen &amp; Paper",sub:"Ruled clipboard &amp; graph-paper favourites — solo, Pass &amp; Play, or live online.",accent:"#60a5fa",count:pItems.length})
      +'<div class="nvh-grid">'+admRenderHubButtonsHtml("penPaper","hub")+'</div>'
    );
    return;
  }

  if(ppScreen==="sc-start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("scattergories")
      ?('<div class="sc-hero-thumb">'+window.CHIF_ART.imgHtml("scattergories","","Scattergories")+'</div>')
      :'<div class="sc-hero-thumb" style="display:grid;place-items:center;font-size:34px">📋</div>';
    ppMount(
      '<div class="sc-hero">'+artThumb+'<div class="sc-hero-copy"><small>RULED PAPER EDITION · OFFLINE &amp; ONLINE</small><b>Scattergories</b><p>Roll the 20-sided letter die, fill your clipboard before the buzzer, add your own custom categories &amp; challenge rivals.</p></div></div>'
      +'<div class="sc-mode-cards">'
      +'<button type="button" class="sc-mode-card m-off" data-pp="go-off-setup"><div class="sc-mode-ico">📝</div><div><b>Offline Clipboard (Solo / Tabletop)</b><small>Play solo for a high score or use one phone as the shared letter die, timer &amp; ruled sheet for the table.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="sc-mode-card m-on" data-pp="go-on-start"><div class="sc-mode-ico">🌐</div><div><b>Online Multiplayer (Own Phones)</b><small>Host a live room with a 7-char code. Auto-duplicate cross-outs, custom room categories &amp; group challenge voting!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>'
      +'<button type="button" class="btn ghost" data-pp="custom-open">✏️ Manage My Custom Categories ('+scCfg.customCats.length+')</button>'
    );
    return;
  }

  if(ppScreen==="sc-off-setup"){
    const deckChips=[
      ...SC_DECKS.map(d=>'<button type="button" class="chip '+(scCfg.deckId===d.id&&!scCfg.customOnly?'on':'')+'" data-pp="cfg-deck" data-v="'+d.id+'">'+d.ico+' '+scEsc(d.name)+'</button>'),
      '<button type="button" class="chip '+(scCfg.deckId==="shuffle"&&!scCfg.customOnly?'on':'')+'" data-pp="cfg-deck" data-v="shuffle">🎲 Shuffle All</button>'
    ].join("");
    const previewCats=scBuildCategoryList(scCfg.deckId,scCfg.catCount,scCfg.customCats,scCfg.includeCustom,scCfg.customOnly);
    ppMount(
      '<div class="sec"><h3>Category Deck</h3><div class="chips">'+deckChips+'</div>'
      +'<div class="row" style="margin-top:10px;gap:8px">'
      +'<button type="button" class="chip '+(scCfg.includeCustom?'on':'')+'" data-pp="cfg-inc-custom">'+(scCfg.includeCustom?'✓':'○')+' Mix Custom ('+scCfg.customCats.length+')</button>'
      +'<button type="button" class="chip '+(scCfg.customOnly?'on':'')+'" data-pp="cfg-only-custom" '+(scCfg.customCats.length?'':'disabled')+'>'+(scCfg.customOnly?'✓':'○')+' Custom Only</button>'
      +'<button type="button" class="chip" data-pp="custom-open">✏️ Edit Custom</button>'
      +'</div></div>'
      +'<div class="sec"><h3>Categories per round</h3><div class="chips">'+[6,8,10,12].map(n=>'<button type="button" class="chip '+(scCfg.catCount===n?'on':'')+'" data-pp="cfg-cnt" data-v="'+n+'">'+n+'</button>').join("")+'</div></div>'
      +'<div class="sec"><h3>Timer &amp; Rounds</h3><div class="chips">'
      +[60,90,120,180].map(t=>'<button type="button" class="chip '+(scCfg.timerSec===t?'on':'')+'" data-pp="cfg-time" data-v="'+t+'">⏱ '+t+'s</button>').join("")
      +'</div><div class="chips" style="margin-top:8px">'
      +[1,3,5].map(r=>'<button type="button" class="chip '+(scCfg.totalRounds===r?'on':'')+'" data-pp="cfg-rounds" data-v="'+r+'">'+r+(r===1?' Round':' Rounds')+'</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3>Letter Die &amp; Scoring</h3><div class="chips">'
      +'<button type="button" class="chip '+(scCfg.letterPool==="20"?'on':'')+'" data-pp="cfg-pool" data-v="20">🎲 Classic 20-Die</button>'
      +'<button type="button" class="chip '+(scCfg.letterPool==="26"?'on':'')+'" data-pp="cfg-pool" data-v="26">🔤 Full A–Z</button>'
      +'<button type="button" class="chip '+(scCfg.allitBonus?'on':'')+'" data-pp="cfg-allit">★ Alliteration +2: '+(scCfg.allitBonus?'ON':'OFF')+'</button>'
      +'</div></div>'
      +scClipboardWrap(
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-family:Georgia,serif;font-size:15px;color:#1d3557">📋 Sheet Preview ('+previewCats.length+')</b><span style="font-size:11.5px;font-weight:800;color:#8c542b">'+(scCfg.bestScore?'Best: '+scCfg.bestScore+' pts':'Ready to roll')+'</span></div>'
        +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:12px;color:#2c3e55">'
        +previewCats.map((c,i)=>'<div><b style="color:#b8382e">'+(i+1)+'.</b> '+scEsc(c)+'</div>').join("")
        +'</div>'
      )
      +'<button type="button" class="btn" data-pp="off-start">🎲 Roll Letter &amp; Start Sheet</button>'
    );
    return;
  }

  if(ppScreen==="sc-off-game"&&scOff){
    if(scOff.phase==="rolling"){
      ppMount(scClipboardWrap(
        '<div class="sc-roll-stage">'
        +'<div class="sc-round-kicker">ROUND '+scOff.round+' OF '+scOff.totalRounds+'</div>'
        +'<div class="sc-roll-big"><span id="sc-roll-letter">'+scEsc(scRollDisplayLetter)+'</span></div>'
        +'<b style="font-family:Georgia,serif;font-size:22px;color:#14284b">Rolling the Letter Die…</b>'
        +'<p style="margin:0;font-size:13px;color:#475569">Grab your pencil — categories unlock in a second!</p>'
        +'</div>'
      ));
      return;
    }
    if(scOff.phase==="writing"){
      const filled=scOff.answers.filter(a=>String(a||"").trim()).length;
      const rowsHtml=scOff.categories.map((cat,i)=>{
        const val=scOff.answers[i]||"";
        const trimmed=val.trim();
        let chkCls="empty",chkTxt="·";
        if(trimmed){
          if(!scStartsWithLetter(trimmed,scOff.letter)){chkCls="bad";chkTxt="!"}
          else if(scOff.allitBonus&&scIsAlliteration(trimmed,scOff.letter)){chkCls="allit";chkTxt="★"}
          else{chkCls="ok";chkTxt="✓"}
        }
        return '<div class="sc-row"><div class="sc-row-head"><span class="sc-num">'+(i+1)+'.</span><span class="sc-cat-lbl">'+scEsc(cat)+'</span></div>'
          +'<div class="sc-inp-wrap"><input class="sc-inp" type="text" autocomplete="off" autocorrect="on" maxlength="64" data-sc-ans="'+i+'" value="'+scEsc(val)+'" placeholder="Starts with '+scEsc(scOff.letter)+'…"><span class="sc-chk '+chkCls+'" id="sc-chk-'+i+'">'+chkTxt+'</span></div></div>';
      }).join("");
      const pct=scOff.timerSec>0?Math.max(0,Math.min(100,(scOff.remMs/(scOff.timerSec*1000))*100)):0;
      ppMount(scClipboardWrap(
        '<div class="sc-sheet-top">'
        +'<div class="sc-die-group">'+scDieHtml(scOff.letter,{clickable:true,act:"off-reroll"})
        +'<div class="sc-round-meta"><span class="sc-round-kicker">ROUND '+scOff.round+' / '+scOff.totalRounds+'</span><span class="sc-round-sub">Tap die to re-roll</span><span class="sc-done-pill" id="sc-filled-cnt">'+filled+'/'+scOff.categories.length+' filled</span></div></div>'
        +'<div class="sc-clock-box"><div class="sc-timer" id="sc-timer-val">⏱ '+scFmtClock(scOff.remMs/1000)+'</div><button type="button" class="sc-mini-btn" data-pp="off-pause">'+(scOff.paused?'▶ Resume':'⏸ Pause')+'</button></div>'
        +'</div>'
        +'<div class="sc-timer-track"><div class="sc-timer-fill" id="sc-timer-bar" style="width:'+pct.toFixed(1)+'%"></div></div>'
        +'<div class="sc-list">'+rowsHtml+'</div>'
        +'<div class="sc-sheet-actions">'
        +'<button type="button" class="sc-paper-btn ink" data-pp="off-done">✓ Pencils Down — Grade Sheet</button>'
        +'</div>'
      ));
      return;
    }
    if(scOff.phase==="review"){
      const rPts=scOffRoundPoints();
      const rowsHtml=scOff.categories.map((cat,i)=>{
        const raw=String(scOff.answers[i]||"").trim();
        const g=scOff.grades[i]||"blank";
        const rowCls=g==="bonus"?"is-bonus":g==="ok"?"is-ok":g==="rej"?"is-rej":"";
        const stampHtml=g==="bonus"?'<span class="sc-stamp bonus">★ +2 ALLIT</span>'
          :g==="ok"?'<span class="sc-stamp ok">✓ +1 PT</span>'
          :g==="rej"?'<span class="sc-stamp rej">✕ CROSSED · 0</span>'
          :'<span class="sc-stamp blank">— BLANK · 0</span>';
        const ctrls=raw
          ?('<div class="sc-rev-ctrls">'
            +'<button type="button" class="sc-mini-btn '+(g==="ok"?'allow':'')+'" data-pp="off-grade" data-i="'+i+'" data-v="ok">✓ Valid (+1)</button>'
            +(scOff.allitBonus?'<button type="button" class="sc-mini-btn '+(g==="bonus"?'bonus':'')+'" data-pp="off-grade" data-i="'+i+'" data-v="bonus">★ Allit (+2)</button>':'')
            +'<button type="button" class="sc-mini-btn '+(g==="rej"?'flagged':'')+'" data-pp="off-grade" data-i="'+i+'" data-v="rej">✕ Duplicate / Cross Out (0)</button>'
            +'</div>')
          :'';
        return '<div class="sc-rev-row '+rowCls+'">'
          +'<div class="sc-rev-main"><div class="sc-rev-txt"><div class="sc-rev-name"><b style="color:#b8382e">'+(i+1)+'.</b> '+scEsc(cat)+'</div>'
          +'<div class="sc-rev-ans '+(g==="rej"?'struck':(!raw?'empty':''))+'">'+(raw?scEsc(raw):'No answer written')+'</div></div>'
          +stampHtml+'</div>'+ctrls+'</div>';
      }).join("");
      ppMount(scClipboardWrap(
        '<div class="sc-sheet-top">'
        +'<div class="sc-die-group">'+scDieHtml(scOff.letter)
        +'<div class="sc-round-meta"><span class="sc-round-kicker">ROUND '+scOff.round+' GRADING</span><span class="sc-round-sub">Tap stamps to cross out duplicates</span></div></div>'
        +'<div class="sc-clock-box"><div class="sc-timer" style="background:#1b7a54;border-color:#6ee7b7">+'+rPts+' pts</div><span class="sc-done-pill">Total: '+(scOff.totalScore+rPts)+'</span></div>'
        +'</div>'
        +'<div class="sc-rev-list">'+rowsHtml+'</div>'
        +'<div class="sc-sheet-actions">'
        +'<button type="button" class="sc-paper-btn emerald" data-pp="off-commit">'+(scOff.round>=scOff.totalRounds?'🏆 Finish &amp; See Final Score':'🎲 Next Round ('+(scOff.round+1)+'/'+scOff.totalRounds+') →')+'</button>'
        +'</div>'
      ));
      return;
    }
    if(scOff.phase==="over"){
      const histHtml=scOff.roundHistory.map(h=>'<div class="sc-score-row"><b>Round '+h.round+'</b><span class="sc-stamp ok" style="transform:none">Letter '+scEsc(h.letter)+'</span><span class="sc-score-pts">'+h.pts+' pts</span></div>').join("");
      ppMount(scClipboardWrap(
        '<div style="text-align:center;padding:8px 0 14px">'
        +'<div style="font-size:44px">🏆</div>'
        +'<div class="sc-round-kicker">OFFICIAL CLIPBOARD SCORE</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:36px;color:#14284b;margin:4px 0">'+scOff.totalScore+' pts</h2>'
        +'<p style="margin:0;font-size:13px;color:#52647a">Personal Best: <b>'+scCfg.bestScore+' pts</b></p>'
        +'</div>'
        +histHtml
        +'<div class="sc-sheet-actions">'
        +'<button type="button" class="sc-paper-btn ink" data-pp="off-start">🎲 Play New Match</button>'
        +'<button type="button" class="sc-paper-btn outline" data-pp="go-off-setup">⚙️ Change Lists</button>'
        +'</div>'
      ));
      return;
    }
  }

  if(ppScreen==="sc-on-start"){
    ppMount(
      '<div class="idg-intro"><b>🌐 Scattergories Online</b><p>Host a live room on your own phones! Everyone writes on their own ruled clipboard, duplicate answers get auto-crossed out in red ink, and anyone can challenge sneaky entries.</p></div>'
      +'<button type="button" class="btn" data-pp="on-hostform">Create a room</button>'
      +'<button type="button" class="btn ghost" data-pp="on-joinform">Join a room</button>'
    );
    return;
  }
  if(ppScreen==="sc-on-create"||ppScreen==="sc-on-join"){
    const isCreate=ppScreen==="sc-on-create";
    ppMount(
      '<div class="idg-entry-hero"><span>'+(isCreate?'HOST SCATTERGORIES':'JOIN SCATTERGORIES')+'</span><b>'+(isCreate?'Open a clipboard table':'Enter the room code')+'</b><p>'+(isCreate?'Create a live room and share the 7-character code with your group.':'Use the 7-character code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="sc-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+scEsc(scJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="btn" data-pp="'+(isCreate?'on-make':'on-join')+'" '+(scBusy?'disabled':'')+'>'+(scBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Scattergories Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(ppScreen==="sc-on-lobby"&&scRoom){
    const ids=scOnIds();
    const deckId=scMeta.deckId||"classic1";
    const catCount=+scMeta.catCount||12;
    const timerSec=+scMeta.timerSec||120;
    const totalRounds=+scMeta.totalRounds||3;
    const letterPool=scMeta.letterPool||"20";
    const allitBonus=scMeta.allitBonus!==false;
    const includeCustom=scMeta.includeCustom!==false;
    const customOnly=!!scMeta.customOnly;
    const roomCustomCnt=Object.keys(scOnCustom||{}).length;
    const deckName=customOnly?"Custom Categories Only":(deckId==="shuffle"?"Shuffle All Decks":(SC_DECKS.find(d=>d.id===deckId)?.name||"Classic List 1"));

    const playersHtml=ids.map((id,idx)=>'<div class="idg-player">'
      +(scOnPlayers[id]?.photo?'<img class="idg-avatar" src="'+scEsc(scOnPlayers[id].photo)+'" alt="">':'<div class="idg-avatar" style="display:grid;place-items:center;font-weight:950;font-size:20px;background:'+SC_AV_COLORS[idx%SC_AV_COLORS.length]+';color:#16112e">'+(scOnName(id)[0]||"P").toUpperCase()+'</div>')
      +'<b>'+scEsc(scOnName(id))+'</b>'+(id===H.uid?' · You':'')+(id===scMeta.hostUid?' · Host':'')
      +'</div>').join("");

    const settingsHtml=scHost
      ? ('<div class="sec"><h3>Category Deck</h3><div class="chips">'
        +SC_DECKS.map(d=>'<button type="button" class="chip '+(deckId===d.id&&!customOnly?'on':'')+'" data-pp="on-set" data-k="deckId" data-v="'+d.id+'">'+d.ico+' '+scEsc(d.name)+'</button>').join("")
        +'<button type="button" class="chip '+(deckId==="shuffle"&&!customOnly?'on':'')+'" data-pp="on-set" data-k="deckId" data-v="shuffle">🎲 Shuffle All</button>'
        +'</div><div class="chips" style="margin-top:8px">'
        +'<button type="button" class="chip '+(includeCustom?'on':'')+'" data-pp="on-tog" data-k="includeCustom">'+(includeCustom?'✓':'○')+' Mix Room Custom ('+roomCustomCnt+')</button>'
        +'<button type="button" class="chip '+(customOnly?'on':'')+'" data-pp="on-tog" data-k="customOnly" '+(roomCustomCnt?'':'disabled')+'>'+(customOnly?'✓':'○')+' Custom Only</button>'
        +'</div></div>'
        +'<div class="sec"><h3>Categories · Timer · Rounds</h3><div class="chips">'
        +[6,8,10,12].map(n=>'<button type="button" class="chip '+(catCount===n?'on':'')+'" data-pp="on-set" data-k="catCount" data-v="'+n+'">'+n+' cats</button>').join("")
        +'</div><div class="chips" style="margin-top:8px">'
        +[60,90,120,180].map(t=>'<button type="button" class="chip '+(timerSec===t?'on':'')+'" data-pp="on-set" data-k="timerSec" data-v="'+t+'">⏱ '+t+'s</button>').join("")
        +'</div><div class="chips" style="margin-top:8px">'
        +[1,3,5].map(r=>'<button type="button" class="chip '+(totalRounds===r?'on':'')+'" data-pp="on-set" data-k="totalRounds" data-v="'+r+'">'+r+(r===1?' Round':' Rounds')+'</button>').join("")
        +'</div><div class="chips" style="margin-top:8px">'
        +'<button type="button" class="chip '+(letterPool==="20"?'on':'')+'" data-pp="on-set" data-k="letterPool" data-v="20">🎲 Classic 20-Die</button>'
        +'<button type="button" class="chip '+(letterPool==="26"?'on':'')+'" data-pp="on-set" data-k="letterPool" data-v="26">🔤 Full A–Z</button>'
        +'<button type="button" class="chip '+(allitBonus?'on':'')+'" data-pp="on-tog" data-k="allitBonus">★ Allit +2: '+(allitBonus?'ON':'OFF')+'</button>'
        +'</div></div>')
      : ('<div class="sec"><h3>Match Settings</h3><p class="idg-small" style="margin:0;line-height:1.6">📋 <b>'+scEsc(deckName)+'</b> · <b>'+catCount+'</b> categories<br>⏱ <b>'+timerSec+'s</b> per round · <b>'+totalRounds+'</b> rounds · '+(letterPool==="26"?'Full A–Z':'20-Letter Die')+(allitBonus?' · ★ Allit +2 ON':'')+'</p></div>');

    ppMount(
      '<div class="idg-intro"><p style="margin:0;text-align:center">ROOM CODE</p><div class="idg-code">'+scEsc(scRoom)+'</div><p style="text-align:center">Scattergories · Share with friends to join on their own phones</p></div>'
      +'<div class="sec"><h3>Players · '+ids.length+'</h3>'+playersHtml+'</div>'
      +'<button type="button" class="btn ghost" data-pp="custom-open" style="margin:0 0 12px">✏️ Room Custom Categories ('+roomCustomCnt+') — Anyone Can Add!</button>'
      +settingsHtml
      +(scHost
        ?'<button type="button" class="btn" data-pp="on-start-game">🎲 Roll Letter &amp; Start Match</button><button type="button" class="btn ghost" data-pp="on-leave">Close Room</button>'
        :'<p class="idg-small" style="text-align:center;margin:10px 0">Waiting for '+scEsc(scOnName(scMeta.hostUid))+' to start the round…</p><button type="button" class="btn ghost" data-pp="on-leave">Leave Room</button>')
    );
    return;
  }

  if(ppScreen==="sc-on-game"&&scRoom){
    const phase=scOnState.phase||"writing";
    const rnd=+scOnState.round||1;
    const totalR=+scOnState.totalRounds||3;
    const letter=scOnState.letter||"S";
    const cats=Array.isArray(scOnState.categories)?scOnState.categories:[];
    const ids=scOnIds();
    const allitOn=scOnState.allitBonus!==false;

    if(phase==="rolling"){
      ppMount(scClipboardWrap(
        '<div class="sc-roll-stage">'
        +'<div class="sc-round-kicker">ONLINE ROUND '+rnd+' OF '+totalR+'</div>'
        +'<div class="sc-roll-big"><span id="sc-roll-letter">'+scEsc(scRollDisplayLetter)+'</span></div>'
        +'<b style="font-family:Georgia,serif;font-size:22px;color:#14284b">Rolling the Letter Die…</b>'
        +'<p style="margin:0;font-size:13px;color:#475569">Get ready! Every player gets the same letter &amp; ruled sheet.</p>'
        +'</div>'
      ));
      return;
    }

    if(phase==="writing"){
      const remMs=Math.max(0,(+scOnState.endsAt||0)-Date.now());
      const totalMs=((+scOnState.timerSec)||120)*1000;
      const pct=totalMs>0?Math.max(0,Math.min(100,(remMs/totalMs)*100)):0;
      const rndMap=scOnAnswers?.[rnd]||{};
      const doneCnt=ids.filter(id=>rndMap[id]?.done).length;
      const rowsHtml=cats.map((cat,i)=>{
        const val=scDraftAnswers[i]||"";
        const trimmed=val.trim();
        let chkCls="empty",chkTxt="·";
        if(trimmed){
          if(!scStartsWithLetter(trimmed,letter)){chkCls="bad";chkTxt="!"}
          else if(allitOn&&scIsAlliteration(trimmed,letter)){chkCls="allit";chkTxt="★"}
          else{chkCls="ok";chkTxt="✓"}
        }
        return '<div class="sc-row"><div class="sc-row-head"><span class="sc-num">'+(i+1)+'.</span><span class="sc-cat-lbl">'+scEsc(cat)+'</span></div>'
          +'<div class="sc-inp-wrap"><input class="sc-inp" type="text" autocomplete="off" autocorrect="on" maxlength="64" data-sc-ans="'+i+'" value="'+scEsc(val)+'" placeholder="Starts with '+scEsc(letter)+'…"'+(scDraftSubmitted?' disabled':'')+'><span class="sc-chk '+chkCls+'" id="sc-chk-'+i+'">'+chkTxt+'</span></div></div>';
      }).join("");

      ppMount(scClipboardWrap(
        '<div class="sc-sheet-top">'
        +'<div class="sc-die-group">'+scDieHtml(letter)
        +'<div class="sc-round-meta"><span class="sc-round-kicker">ROUND '+rnd+' / '+totalR+'</span><span class="sc-round-sub">Letter “'+scEsc(letter)+'”</span><span class="sc-done-pill" id="sc-done-pill">✓ '+doneCnt+'/'+ids.length+' locked in</span></div></div>'
        +'<div class="sc-clock-box"><div class="sc-timer" id="sc-timer-val">⏱ '+scFmtClock(remMs/1000)+'</div><span class="sc-done-pill">'+(scDraftSubmitted?'Locked in!':'Auto-saves at 0:00')+'</span></div>'
        +'</div>'
        +'<div class="sc-timer-track"><div class="sc-timer-fill" id="sc-timer-bar" style="width:'+pct.toFixed(1)+'%"></div></div>'
        +'<div class="sc-list">'+rowsHtml+'</div>'
        +'<div class="sc-sheet-actions">'
        +(scDraftSubmitted
          ?'<button type="button" class="sc-paper-btn outline" data-pp="on-unlock">✏️ Edit Answers</button>'
          :'<button type="button" class="sc-paper-btn emerald" data-pp="on-lock">✓ Lock In My Sheet</button>')
        +(scHost?'<button type="button" class="sc-paper-btn crimson" data-pp="on-end-timer">🛑 Stop Clock Now</button>':'')
        +'</div>'
      ));
      return;
    }

    if(phase==="review"){
      const catIdx=Math.max(0,Math.min(cats.length-1,+scOnState.reviewCatIdx||0));
      const catName=cats[catIdx]||("Category "+(catIdx+1));
      const rndAns=scOnAnswers?.[rnd]||{};
      const rndVotes=scOnVotes?.[rnd]||{};
      const overrides=scOnState.hostOverrides||{};
      const graded=scGradeCategory(rnd,catIdx,letter,allitOn,ids,rndAns,rndVotes,overrides);

      const tabsHtml=cats.map((_,i)=>'<button type="button" class="sc-tab '+(i===catIdx?'on':'')+'" '+(scHost?'data-pp="on-rev-cat" data-i="'+i+'"':'disabled')+'>'+(i+1)+'</button>').join("");
      const listHtml=ids.map((id,idx)=>{
        const g=graded[id];
        const rowCls=g.status==="bonus"?"is-bonus":g.status==="ok"?"is-ok":g.status==="dup"?"is-dup":g.status==="rej"?"is-rej":"";
        const stampHtml=g.status==="bonus"?'<span class="sc-stamp bonus">★ +2 ALLIT</span>'
          :g.status==="ok"?'<span class="sc-stamp ok">✓ +1 PT</span>'
          :g.status==="dup"?'<span class="sc-stamp dup">✕ DUPLICATE · 0</span>'
          :g.status==="rej"?'<span class="sc-stamp rej">✕ REJECTED · 0</span>'
          :'<span class="sc-stamp blank">— BLANK · 0</span>';
        const myFlag=Boolean(rndVotes?.[catIdx]?.[id]?.[H.uid]);
        const avHtml=scOnPlayers[id]?.photo
          ?'<div class="sc-rev-av"><img src="'+scEsc(scOnPlayers[id].photo)+'" alt=""></div>'
          :'<div class="sc-rev-av" style="background:'+SC_AV_COLORS[idx%SC_AV_COLORS.length]+';color:#fff">'+scEsc((scOnName(id)[0]||"P").toUpperCase())+'</div>';
        const ctrlBtns=[];
        if(g.txt&&id!==H.uid){
          ctrlBtns.push('<button type="button" class="sc-mini-btn '+(myFlag?'flagged':'')+'" data-pp="on-challenge" data-i="'+catIdx+'" data-u="'+scEsc(id)+'">'+(myFlag?'🚩 Challenged':'🚩 Challenge')+(g.rejectVoters.length?' ('+g.rejectVoters.length+'/'+g.majorityNeed+')':'')+'</button>');
        }else if(g.txt&&g.rejectVoters.length){
          ctrlBtns.push('<span style="font-size:11.5px;font-weight:850;color:#b91c1c">🚩 '+g.rejectVoters.length+'/'+g.majorityNeed+' challenged</span>');
        }
        if(scHost&&g.txt){
          ctrlBtns.push('<button type="button" class="sc-mini-btn '+(g.override==="allow"?'allow':'')+'" data-pp="on-override" data-i="'+catIdx+'" data-u="'+scEsc(id)+'" data-v="allow">✓ Host Allow</button>');
          ctrlBtns.push('<button type="button" class="sc-mini-btn '+(g.override==="reject"?'flagged':'')+'" data-pp="on-override" data-i="'+catIdx+'" data-u="'+scEsc(id)+'" data-v="reject">✕ Host Reject</button>');
        }
        return '<div class="sc-rev-row '+rowCls+'">'
          +'<div class="sc-rev-main"><div class="sc-rev-who">'+avHtml+'<div class="sc-rev-txt"><div class="sc-rev-name">'+scEsc(scOnName(id))+(id===H.uid?' (you)':'')+(g.reason?' · '+scEsc(g.reason):'')+'</div>'
          +'<div class="sc-rev-ans '+((g.status==="dup"||g.status==="rej")?'struck':(!g.txt?'empty':''))+'">'+(g.txt?scEsc(g.txt):'— blank —')+'</div></div></div>'
          +stampHtml+'</div>'
          +(ctrlBtns.length?'<div class="sc-rev-ctrls">'+ctrlBtns.join("")+'</div>':'')
          +'</div>';
      }).join("");

      const isLastCat=catIdx>=cats.length-1;
      ppMount(scClipboardWrap(
        '<div class="sc-sheet-top">'
        +'<div class="sc-die-group">'+scDieHtml(letter)
        +'<div class="sc-round-meta"><span class="sc-round-kicker">ROUND '+rnd+' REVIEW</span><span class="sc-round-sub">Category '+(catIdx+1)+' of '+cats.length+'</span></div></div>'
        +'<div class="sc-clock-box"><span class="sc-stamp ok" style="transform:none">Duplicates Auto-Crossed</span></div>'
        +'</div>'
        +'<div class="sc-tab-strip">'+tabsHtml+'</div>'
        +'<div class="sc-rev-cat-banner"><small>CATEGORY #'+(catIdx+1)+' · LETTER '+scEsc(letter)+'</small><b>'+scEsc(catName)+'</b></div>'
        +'<div class="sc-rev-list">'+listHtml+'</div>'
        +'<div class="sc-sheet-actions">'
        +(scHost
          ? ((catIdx>0?'<button type="button" class="sc-paper-btn outline" style="flex:0 0 auto" data-pp="on-rev-cat" data-i="'+(catIdx-1)+'">‹ Prev</button>':'')
            +(isLastCat
              ?'<button type="button" class="sc-paper-btn emerald" data-pp="on-finish-review">🏆 Tally Round Scores</button>'
              :'<button type="button" class="sc-paper-btn ink" data-pp="on-rev-cat" data-i="'+(catIdx+1)+'">Next Category →</button>'))
          : '<p style="margin:0;width:100%;text-align:center;font-size:12.5px;font-weight:800;color:#475569">Tap 🚩 Challenge on any questionable answer · Host advances categories</p>')
        +'</div>'
      ));
      return;
    }

    if(phase==="scores"||phase==="finished"){
      const isFinal=phase==="finished";
      const rows=ids.map(id=>({
        id,name:scOnName(id),photo:scOnPlayers[id]?.photo||"",
        total:+scOnState.scores?.[id]||0,
        delta:+scOnState.roundScores?.[id]||0
      })).sort((a,b)=>b.total-a.total||b.delta-a.delta||a.name.localeCompare(b.name));
      const winner=rows[0];
      const boardHtml=rows.map((r,i)=>'<div class="sc-score-row '+(i===0?'top1':'')+'">'
        +'<b style="font-family:Georgia,serif;font-size:16px;min-width:22px;color:#b8382e">'+(i+1)+'.</b>'
        +(r.photo?'<div class="sc-rev-av"><img src="'+scEsc(r.photo)+'" alt=""></div>':'<div class="sc-rev-av" style="background:'+SC_AV_COLORS[i%SC_AV_COLORS.length]+';color:#fff">'+scEsc((r.name[0]||"P").toUpperCase())+'</div>')
        +'<b style="font-size:15px;color:#14284b">'+scEsc(r.name)+(r.id===H.uid?' (you)':'')+'</b>'
        +'<span class="sc-score-delta">+'+r.delta+'</span>'
        +'<span class="sc-score-pts">'+r.total+'</span>'
        +'</div>').join("");
      ppMount(scClipboardWrap(
        '<div style="text-align:center;padding:6px 0 14px">'
        +'<div style="font-size:'+(isFinal?44:34)+'px">'+(isFinal?'🏆':'📋')+'</div>'
        +'<div class="sc-round-kicker">'+(isFinal?'SCATTERGORIES CHAMPION':('ROUND '+rnd+' OF '+totalR+' SCORES'))+'</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:28px;color:#14284b;margin:4px 0">'+(isFinal?scEsc(winner?.name||"Winner"):'Leaderboard')+'</h2>'
        +(isFinal?'<p style="margin:0;font-size:13px;color:#52647a">Finished with <b>'+(winner?.total||0)+' pts</b> across '+totalR+' '+(totalR===1?'round':'rounds')+'!</p>':'')
        +'</div>'
        +boardHtml
        +'<div class="sc-sheet-actions">'
        +(scHost
          ? (isFinal
              ?'<button type="button" class="sc-paper-btn ink" data-pp="on-start-game">🎲 Play New Match</button><button type="button" class="sc-paper-btn outline" data-pp="on-to-lobby">⚙️ Back to Lobby</button>'
              :'<button type="button" class="sc-paper-btn emerald" data-pp="on-next-round">🎲 Roll Round '+(rnd+1)+' / '+totalR+' →</button>')
          : '<p style="margin:0;width:100%;text-align:center;font-size:12.5px;font-weight:800;color:#475569">Waiting for '+scEsc(scOnName(scMeta.hostUid))+'…</p>')
        +'</div>'
      ));
      return;
    }
  }
}

function ppHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-pphome]"))return;
  const b=document.createElement("button");
  b.type="button";
  b.className="card game-tile pp-tile";
  b.dataset.pphome="1";
  b.innerHTML='<span class="tile-icon">📝</span><span class="tile-copy"><b>Pen &amp; Paper</b><small>Scattergories, Hangman, Warships, Dots &amp; Boxes &amp; 20 Questions (Offline &amp; Online).</small></span><span class="tile-tag">'+chifCountLabel("penPaper",true)+' · PAPER · ONLINE</span><span class="tile-arrow">↗</span>';
  const old=app.querySelector(".pp-placeholder"),grid=app.querySelector(".game-grid");
  old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
}
/* Phase 5: Classic Grid ppHomeCard observer removed */

CHIF.input.onInput(["#sc-code", "data-sc-ans"],e=>{
  const codeInp=e.target.closest("#sc-code");
  if(codeInp){scJoinCode=codeInp.value.toUpperCase();return}

  const ansInp=e.target.closest("[data-sc-ans]");
  if(!ansInp)return;
  const idx=+ansInp.dataset.scAns;
  const val=ansInp.value;
  if(ppScreen==="sc-off-game"&&scOff&&scOff.phase==="writing"){
    scOff.answers[idx]=val;
    const trimmed=val.trim();
    const chk=document.getElementById("sc-chk-"+idx);
    if(chk){
      if(!trimmed){chk.className="sc-chk empty";chk.textContent="·"}
      else if(!scStartsWithLetter(trimmed,scOff.letter)){chk.className="sc-chk bad";chk.textContent="!"}
      else if(scOff.allitBonus&&scIsAlliteration(trimmed,scOff.letter)){chk.className="sc-chk allit";chk.textContent="★"}
      else{chk.className="sc-chk ok";chk.textContent="✓"}
    }
    const cntEl=document.getElementById("sc-filled-cnt");
    if(cntEl)cntEl.textContent=scOff.answers.filter(a=>String(a||"").trim()).length+"/"+scOff.categories.length+" filled";
    return;
  }
  if(ppScreen==="sc-on-game"&&scRoom&&scOnState.phase==="writing"){
    scDraftAnswers[idx]=val;
    const trimmed=val.trim();
    const chk=document.getElementById("sc-chk-"+idx);
    if(chk){
      if(!trimmed){chk.className="sc-chk empty";chk.textContent="·"}
      else if(!scStartsWithLetter(trimmed,scOnState.letter)){chk.className="sc-chk bad";chk.textContent="!"}
      else if(scOnState.allitBonus!==false&&scIsAlliteration(trimmed,scOnState.letter)){chk.className="sc-chk allit";chk.textContent="★"}
      else{chk.className="sc-chk ok";chk.textContent="✓"}
    }
    if(scSaveDebounce)clearTimeout(scSaveDebounce);
    scSaveDebounce=setTimeout(()=>{scOnSaveMyAnswers(false).catch(()=>{})},950);
  }
},true);

CHIF.input.onClick(["data-pp", "data-pphome"],async e=>{
  const homeBtn=e.target.closest("[data-pphome]");
  if(homeBtn){
    e.preventDefault();e.stopImmediatePropagation();
    ppOpenHub();return;
  }
  const btn=e.target.closest("[data-pp]");
  if(!btn)return;
  const a=btn.dataset.pp;
  if((a==="custom-close"||a==="how-close")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  ppErr="";
  try{
    if(a==="home"){
      if(scRoom&&!(await CHIF.ui.confirm(scHost?"Close this Scattergories room for everyone?":"Leave this Scattergories room?")))return;
      if(scRoom){await scOnLeave();return}
      if(hmRoom&&!(await CHIF.ui.confirm(hmHost?"Close this Hangman room for everyone?":"Leave this Hangman room?")))return;
      if(hmRoom){await hmOnLeave();return}
      if(wsRoom&&!(await CHIF.ui.confirm(wsHost?"Close this Warships room for everyone?":"Leave this Warships room?")))return;
      if(wsRoom){await wsOnLeave();return}
      if(dbxRoom&&!(await CHIF.ui.confirm(dbxHost?"Close this Dots & Boxes room for everyone?":"Leave this Dots & Boxes room?")))return;
      if(dbxRoom){await dbxOnLeave();return}
      if(tqRoom&&!(await CHIF.ui.confirm(tqHost?"Close this 20 Questions room for everyone?":"Leave this 20 Questions room?")))return;
      if(tqRoom){await tqOnLeave();return}
      ppMain();return;
    }
    if(a==="back"){
      if(ppScreen==="hub"){ppMain();return}
      if(ppScreen==="sc-start"||ppScreen==="hm-start"||ppScreen==="ws-start"||ppScreen==="dbx-start"||ppScreen==="tq-start"){ppMain();return}
      if(ppScreen==="sc-off-setup"||ppScreen==="sc-on-start"){ppScreen="sc-start";ppRender();return}
      if(ppScreen==="sc-on-create"||ppScreen==="sc-on-join"){ppScreen="sc-on-start";ppRender();return}
      if(ppScreen==="sc-off-game"){
        if(scOff&&scOff.phase!=="over"&&!(await CHIF.ui.confirm("Leave this Scattergories match and go back to setup?")))return;
        scStopOffTimers();scOff=null;ppScreen="sc-off-setup";ppRender();return;
      }
      if(scRoom){
        if(!(await CHIF.ui.confirm(scHost?"Close this Scattergories room for everyone?":"Leave this Scattergories room?")))return;
        await scOnLeave();return;
      }
      if(ppScreen.startsWith("hm-")){await hmHandleBack();return}
      if(ppScreen.startsWith("ws-")){await wsHandleBack();return}
      if(ppScreen.startsWith("dbx-")){await dbxHandleBack();return}
      if(ppScreen.startsWith("tq-")){await tqHandleBack();return}
      ppMain();return;
    }
    if(a==="open-sc"){ppScreen="sc-start";ppRender();return}
    if(a==="open-hm"){hmOpenGame();return}
    if(a==="open-ws"){wsOpenGame();return}
    if(a==="open-dbx"){dbxOpenGame();return}
    if(a==="open-tq"){tqOpenGame();return}
    if(a.startsWith("hm-")){await hmHandleClick(a,btn);return}
    if(a.startsWith("ws-")){await wsHandleClick(a,btn);return}
    if(a.startsWith("dbx-")){await dbxHandleClick(a,btn);return}
    if(a.startsWith("tq-")){await tqHandleClick(a,btn);return}
    if(a==="go-off-setup"){scStopOffTimers();ppScreen="sc-off-setup";ppRender();return}
    if(a==="go-on-start"){ppScreen="sc-on-start";ppRender();return}
    if(a==="how-open"){scHowOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");ppRender();return}
    if(a==="how-close"){scHowOpen=false;ppRender();return}
    if(a==="custom-open"){scCustomOpen=true;if(window.CHIF_SFX)window.CHIF_SFX.play("modal");ppRender();return}
    if(a==="custom-close"){scCustomOpen=false;ppRender();return}

    if(a==="add-custom"){
      const ta=document.getElementById("sc-custom-input");
      const raw=(ta?.value||"").split(/[\n,]+/).map(x=>x.trim().slice(0,52)).filter(Boolean);
      if(!raw.length){catShowToast("Type at least one category!");return}
      const existing=new Set(scCfg.customCats.map(x=>x.toLowerCase()));
      let added=0;
      raw.forEach(c=>{if(!existing.has(c.toLowerCase())&&scCfg.customCats.length<80){scCfg.customCats.unshift(c);existing.add(c.toLowerCase());added++}});
      scCfg.includeCustom=true;
      scSaveCfg();
      catShowToast(added?"✨ Added "+added+" custom "+(added===1?"category":"categories")+"!":"Already in your list!");
      ppRender();return;
    }
    if(a==="del-custom"){
      const i=+btn.dataset.i;
      if(i>=0&&i<scCfg.customCats.length){
        scCfg.customCats.splice(i,1);
        if(!scCfg.customCats.length)scCfg.customOnly=false;
        scSaveCfg();ppRender();
      }
      return;
    }
    if(a==="clear-custom"){
      if(!(await CHIF.ui.confirm("Remove all saved custom categories?")))return;
      scCfg.customCats=[];scCfg.customOnly=false;scSaveCfg();ppRender();return;
    }
    if(a==="on-add-custom"){
      if(!scRoom)return;
      const ta=document.getElementById("sc-custom-input");
      const raw=(ta?.value||"").split(/[\n,]+/).map(x=>x.trim().slice(0,52)).filter(Boolean);
      if(!raw.length){catShowToast("Type at least one category!");return}
      const myName=scOnName(H.uid);
      const writes=raw.slice(0,20).map((txt,k)=>{
        const cid="c_"+Date.now()+"_"+k+"_"+Math.random().toString(36).slice(2,5);
        return set(scR("scCustom/"+cid),{text:txt,by:myName,byUid:H.uid,ts:Date.now()});
      });
      await Promise.all(writes);
      if(ta)ta.value="";
      catShowToast("✨ Added "+writes.length+" to room deck!");
      return;
    }
    if(a==="on-del-custom"){
      const cid=btn.dataset.v;
      if(scRoom&&cid)await remove(scR("scCustom/"+cid));
      return;
    }

    if(a==="cfg-deck"){scCfg.deckId=btn.dataset.v||"classic1";scCfg.customOnly=false;scSaveCfg();ppRender();return}
    if(a==="cfg-inc-custom"){scCfg.includeCustom=!scCfg.includeCustom;if(!scCfg.includeCustom)scCfg.customOnly=false;scSaveCfg();ppRender();return}
    if(a==="cfg-only-custom"){if(scCfg.customCats.length){scCfg.customOnly=!scCfg.customOnly;if(scCfg.customOnly)scCfg.includeCustom=true;scSaveCfg();ppRender()}return}
    if(a==="cfg-cnt"){scCfg.catCount=[6,8,10,12].includes(+btn.dataset.v)?+btn.dataset.v:12;scSaveCfg();ppRender();return}
    if(a==="cfg-time"){scCfg.timerSec=[60,90,120,180].includes(+btn.dataset.v)?+btn.dataset.v:120;scSaveCfg();ppRender();return}
    if(a==="cfg-rounds"){scCfg.totalRounds=[1,3,5].includes(+btn.dataset.v)?+btn.dataset.v:3;scSaveCfg();ppRender();return}
    if(a==="cfg-pool"){scCfg.letterPool=btn.dataset.v==="26"?"26":"20";scSaveCfg();ppRender();return}
    if(a==="cfg-allit"){scCfg.allitBonus=!scCfg.allitBonus;scSaveCfg();ppRender();return}

    if(a==="off-start"){scOffStartMatch();return}
    if(a==="off-reroll"){
      if(!scOff||scOff.phase!=="writing")return;
      const nextL=scPickLetter(scCfg.letterPool,[scOff.letter]);
      scOff.letter=nextL;
      scOff.remMs=scOff.timerSec*1000;scOff.lastTickTs=Date.now();scOff.paused=false;
      if(window.CHIF_SFX)window.CHIF_SFX.play("diceLand");
      ppRender();return;
    }
    if(a==="off-pause"){
      if(!scOff||scOff.phase!=="writing")return;
      scOff.paused=!scOff.paused;
      if(!scOff.paused)scOff.lastTickTs=Date.now();
      ppRender();return;
    }
    if(a==="off-done"){scOffFinishWriting();return}
    if(a==="off-grade"){
      if(!scOff||scOff.phase!=="review")return;
      const i=+btn.dataset.i,v=btn.dataset.v;
      if(i>=0&&i<scOff.grades.length&&["ok","bonus","rej"].includes(v)){
        scOff.grades[i]=v;
        if(window.CHIF_SFX)window.CHIF_SFX.play("chip");
        ppRender();
      }
      return;
    }
    if(a==="off-commit"){scOffCommitRound();return}

    if(a==="on-hostform"){H.resetInlineProfile();ppScreen="sc-on-create";ppRender();return}
    if(a==="on-joinform"){H.resetInlineProfile();scJoinCode="";ppScreen="sc-on-join";ppRender();return}
    if(a==="on-make"){await scOnCreate();return}
    if(a==="on-join"){await scOnJoin();return}
    if(a==="on-leave"){await scOnLeave();return}
    if(a==="on-set"){
      if(!scHost||!scRoom)return;
      const k=btn.dataset.k,v=btn.dataset.v;
      if(k==="deckId")await update(scR("meta"),{deckId:v,customOnly:false});
      else if(k==="catCount"||k==="timerSec"||k==="totalRounds")await update(scR("meta"),{[k]:+v});
      else if(k==="letterPool")await update(scR("meta"),{letterPool:v==="26"?"26":"20"});
      return;
    }
    if(a==="on-tog"){
      if(!scHost||!scRoom)return;
      const k=btn.dataset.k;
      if(k==="allitBonus")await update(scR("meta"),{allitBonus:!(scMeta.allitBonus!==false)});
      else if(k==="includeCustom"){const nxt=!(scMeta.includeCustom!==false);await update(scR("meta"),{includeCustom:nxt,...(!nxt?{customOnly:false}:{})})}
      else if(k==="customOnly"){const nxt=!scMeta.customOnly;await update(scR("meta"),{customOnly:nxt,...(nxt?{includeCustom:true}:{})})}
      return;
    }
    if(a==="on-start-game"){await scOnStartRound(true);return}
    if(a==="on-next-round"){await scOnStartRound(false);return}
    if(a==="on-to-lobby"){if(scHost&&scRoom)await update(scR("scState"),{phase:"waiting"});return}
    if(a==="on-lock"){await scOnSaveMyAnswers(true);return}
    if(a==="on-unlock"){scDraftSubmitted=false;await scOnSaveMyAnswers(false);ppRender();return}
    if(a==="on-end-timer"){if(!scHost||!scRoom)return;await scOnCheckHostAuto(true);return}
    if(a==="on-rev-cat"){if(!scHost||!scRoom)return;await update(scR("scState"),{reviewCatIdx:+btn.dataset.i||0});return}
    if(a==="on-challenge"){await scOnToggleChallenge(+btn.dataset.i||0,btn.dataset.u||"");return}
    if(a==="on-override"){await scOnHostOverride(+btn.dataset.i||0,btn.dataset.u||"",btn.dataset.v||"");return}
    if(a==="on-finish-review"){await scOnFinishReview();return}
  }catch(err){
    ppErr=err?.message||String(err);
    ppRender();
  }
},true);




// ============================================================================
// PEN & PAPER: HANGMAN (RULED PAPER) & WARSHIPS / SEA BATTLE (GRAPH PAPER) v87
// Offline (Solo / Smart AI / Pass & Play) + Online Multiplayer (7-char Rooms)
// Uses existing Firebase_database_rules_v15.json nodes (meta, players, scState,
// scAnswers, scVotes) — zero permission errors, zero rule re-uploads needed!
// ============================================================================

const HM_CFG_KEY="chif_hm_cfg_v1";
const HM_PACKS=[
  {id:"mix",ico:"🎲",name:"Everything Mix"},
  {id:"movies",ico:"🎬",name:"Movies & TV",words:[
    ["INCEPTION","Dream within a dream heist"],
    ["INTERSTELLAR","Black hole space mission"],
    ["GLADIATOR","Roman arena champion"],
    ["JURASSIC PARK","Dinosaurs brought back to life"],
    ["THE MATRIX","Red pill or blue pill"],
    ["SPIDERMAN","Friendly neighbourhood wall-crawler"],
    ["BREAKING BAD","Chemistry teacher turned kingpin"],
    ["STRANGER THINGS","Upside down Hawkins kids"],
    ["AVATAR","Blue aliens on Pandora"],
    ["TITANIC","Unsinkable ocean liner romance"],
    ["SHREK","Ogre with a talking donkey"],
    ["TOY STORY","Cowboy and space ranger toys"],
    ["THE GODFATHER","Offer you cannot refuse"],
    ["JOKER","Gotham clown prince of crime"],
    ["OPPENHEIMER","Father of the atomic bomb"],
    ["BARBIE","Plastic doll enters the real world"],
    ["DUNE","Desert planet spice wars"],
    ["SQUID GAME","Deadly Korean playground contests"],
    ["PEAKY BLINDERS","Birmingham flat-cap gangsters"],
    ["GAME OF THRONES","Battle for the Iron Throne"],
    ["THE OFFICE","Awkward paper company comedy"],
    ["FINDING NEMO","Lost clownfish across the ocean"],
    ["RATATOUILLE","Little rat chef in Paris"],
    ["BLACK PANTHER","Vibranium king of Wakanda"],
    ["DEADPOOL","Fourth-wall breaking mercenary"],
    ["THE LION KING","Circle of life savannah cub"],
    ["HOME ALONE","Burglars outsmarted by a kid"],
    ["HARRY POTTER","Boy wizard with a lightning scar"],
    ["LORD OF THE RINGS","Quest to destroy one ring"],
    ["MINECRAFT","Blocky survival movie adventure"]
  ]},
  {id:"places",ico:"🌍",name:"Countries & Cities",words:[
    ["SWITZERLAND","Alps, watches and chocolate"],
    ["JAPAN","Land of the rising sun"],
    ["AUSTRALIA","Kangaroos and the Outback"],
    ["BRAZIL","Carnival, samba and Amazon"],
    ["ICELAND","Volcanoes, geysers and glaciers"],
    ["PORTUGAL","Lisbon trams and pastel de nata"],
    ["EGYPT","Pyramids along the Nile"],
    ["ARGENTINA","Tango and World Cup football"],
    ["MOROCCO","Marrakech markets and Sahara"],
    ["CANADA","Maple syrup and Rocky Mountains"],
    ["TOKYO","Neon megacity with bullet trains"],
    ["LONDON","Big Ben, Thames and red buses"],
    ["PALERMO","Historic sunny capital of Sicily"],
    ["REYKJAVIK","World's northernmost capital city"],
    ["AMSTERDAM","Canals, tulips and bicycles"],
    ["ISTANBUL","City straddling Europe and Asia"],
    ["BARCELONA","Gaudi basilica and Mediterranean beach"],
    ["NEW YORK","The city that never sleeps"],
    ["SINGAPORE","Futuristic garden island state"],
    ["NEW ZEALAND","Middle-earth fjords and kiwis"],
    ["COLOMBIA","Andes coffee and emeralds"],
    ["NORWAY","Deep fjords and northern lights"],
    ["SCOTLAND","Highlands, lochs and bagpipes"],
    ["GREECE","Whitewashed islands and Acropolis"],
    ["DUBAI","Tallest skyscraper in the desert"],
    ["VIENNA","Classical music capital of Austria"],
    ["SEOUL","K-pop, palaces and street food"],
    ["ZURICH","Lakeside Swiss financial hub"],
    ["VENICE","Floating city of gondolas"],
    ["MEXICO CITY","Aztec heritage and tacos"]
  ]},
  {id:"animals",ico:"🦁",name:"Animals & Wildlife",words:[
    ["CHAMELEON","Colour-changing tree lizard"],
    ["PENGUIN","Tuxedo-wearing flightless swimmer"],
    ["OCTOPUS","Eight-armed ocean escape artist"],
    ["FLAMINGO","Pink bird standing on one leg"],
    ["PLATYPUS","Duck-billed egg-laying mammal"],
    ["CHEETAH","Fastest sprinter on land"],
    ["AXOLOTL","Smiling regenerating salamander"],
    ["MEERKAT","Desert lookout standing upright"],
    ["NARWHAL","Arctic whale with a unicorn tusk"],
    ["HEDGEHOG","Spiky garden nocturnal roller"],
    ["ALBATROSS","Giant seabird with huge wingspan"],
    ["CAPYBARA","Chillest giant rodent on Earth"],
    ["KOMODO DRAGON","Giant Indonesian island lizard"],
    ["SNOW LEOPARD","Elusive mountain big cat"],
    ["PANGOLIN","Armoured anteater made of scales"],
    ["DOLPHIN","Clever echolocating ocean jumper"],
    ["GORILLA","Silverback rainforest giant"],
    ["PEACOCK","Iridescent fan-tailed bird"],
    ["JELLYFISH","Translucent stinging drifter"],
    ["SCORPION","Desert arachnid with a stinger"],
    ["KANGAROO","Pouched Australian high jumper"],
    ["CROCODILE","Armoured river ambush reptile"],
    ["HUMMINGBIRD","Tiny hovering nectar drinker"],
    ["WOLF","Howling pack hunter"],
    ["RHINOCEROS","Heavy horned savannah charger"],
    ["ELEPHANT","Largest land mammal with trunk"],
    ["OTTER","Playful river pebble juggler"],
    ["FALCON","High-speed diving raptor"],
    ["MANTA RAY","Graceful winged sea glider"],
    ["RED PANDA","Fluffy bamboo-eating climber"]
  ]},
  {id:"food",ico:"🍕",name:"Food & Drink",words:[
    ["CARBONARA","Creamy Roman egg and pecorino pasta"],
    ["CROISSANT","Flaky crescent French pastry"],
    ["TIRAMISU","Coffee-soaked Italian layered dessert"],
    ["AVOCADO","Green toast favourite with big pit"],
    ["QUESADILLA","Melted cheese folded in tortilla"],
    ["ESPRESSO","Concentrated shot of dark coffee"],
    ["CHURROS","Cinnamon sugar fried dough sticks"],
    ["LASAGNA","Layered oven-baked pasta classic"],
    ["GUACAMOLE","Mashed lime and coriander dip"],
    ["PISTACHIO","Green nut inside a split shell"],
    ["PANCAKES","Griddle stack with maple syrup"],
    ["RAMEN","Rich Japanese noodle soup bowl"],
    ["FALAFEL","Crispy spiced chickpea fritters"],
    ["CHEESECAKE","Biscuit base creamy baked slice"],
    ["BURRITO","Loaded wrapped Mexican roll"],
    ["SMOOTHIE","Blended fruit and yogurt drink"],
    ["FOCACCIA","Olive oil dimpled Italian bread"],
    ["BOLOGNESE","Slow-simmered meat pasta sauce"],
    ["CINNAMON","Warm sweet swirling bakery spice"],
    ["PROFITEROLE","Cream-filled choux pastry puff"],
    ["PAD THAI","Tamarind stir-fried rice noodles"],
    ["FISH AND CHIPS","British seaside takeaway classic"],
    ["SHAWARMA","Spiced vertical spit carved wrap"],
    ["BLUEBERRY","Tiny antioxidant-packed purple berry"],
    ["MOZZARELLA","Stretchy melted pizza cheese"],
    ["MACARONI","Curved pasta tubes in cheese"],
    ["BROWNIE","Fudgy dark chocolate baked square"],
    ["MILKSHAKE","Thick ice cream diner drink"],
    ["PRETZEL","Twisted salty golden baked knot"],
    ["MANGO","Sweet tropical golden stone fruit"]
  ]},
  {id:"sports",ico:"⚽",name:"Sports & Games",words:[
    ["ARSENAL","North London Gunners football club"],
    ["WIMBLEDON","Grass-court tennis championship"],
    ["BASKETBALL","Hoops, dunks and three-pointers"],
    ["FORMULA ONE","High-speed open-wheel motorsport"],
    ["BADMINTON","Shuttlecock over a high net"],
    ["GYMNASTICS","Flips, rings and balance beam"],
    ["VOLLEYBALL","Spike and block across the sand"],
    ["SKATEBOARD","Four wheels, kickflips and rails"],
    ["CRICKET","Wickets, overs and centuries"],
    ["ARCHERY","Bow, arrow and bullseye target"],
    ["TRIATHLON","Swim, bike and run endurance test"],
    ["CHECKMATE","Winning trap on the chess board"],
    ["SNOWBOARD","Carving down powdery slopes"],
    ["MARATHON","Twenty-six mile road race"],
    ["BASEBALL","Home runs, pitchers and bases"],
    ["BILLIARDS","Cue stick and baize pockets"],
    ["WRESTLING","Grappling mat takedowns"],
    ["FENCING","Foils, masks and quick lunges"],
    ["BOXING","Twelve rounds inside the ring"],
    ["CYCLING","Peloton sprint up mountain cols"],
    ["PENALTY KICK","Twelve-yard football showdown"],
    ["GRAND SLAM","Four major trophies in one year"],
    ["TABLE TENNIS","Rapid-fire ping pong rallies"],
    ["WATER POLO","Treading water team goal sport"],
    ["DODGEBALL","Duck, dip, dive and throw"],
    ["DARTS","Aiming for triple twenty"],
    ["POKER","Bluffing with a royal flush"],
    ["SNOOKER","Red balls and coloured pots"],
    ["SURFING","Riding cresting ocean barrels"],
    ["PARKOUR","Urban rooftop vaulting and leaps"]
  ]},
  {id:"tech",ico:"💻",name:"Tech & Science",words:[
    ["ALGORITHM","Step-by-step problem solving recipe"],
    ["DATABASE","Structured store for digital records"],
    ["FIREWALL","Network gatekeeper blocking threats"],
    ["SATELLITE","Orbiting relay high above Earth"],
    ["QUANTUM","Subatomic physics of superposition"],
    ["COMPILER","Turns source code into machine code"],
    ["GRAVITY","Force keeping planets in orbit"],
    ["KEYBOARD","Mechanical switches under your fingers"],
    ["BLUETOOTH","Short-range wireless gadget link"],
    ["ASTRONAUT","Spacewalking orbital explorer"],
    ["ENCRYPTION","Scrambling secrets with a key"],
    ["MICROCHIP","Billions of transistors on silicon"],
    ["TELESCOPE","Mirrors peering into deep space"],
    ["PROTOTYPE","Early working build to test ideas"],
    ["VIRTUAL REALITY","Headset immersion in 3D worlds"],
    ["NEURAL NETWORK","Layered AI learning from data"],
    ["SPECTRUM","Rainbow band of wavelengths"],
    ["ECLIPSE","Moon casting shadow on the Sun"],
    ["MOLECULE","Atoms bonded together chemically"],
    ["ROBOTICS","Sensors, servos and smart machines"],
    ["BATTERY","Stored chemical electrical power"],
    ["BROWSER","Window onto the worldwide web"],
    ["CYBERSECURITY","Defending systems from hackers"],
    ["PHOTON","Massless packet of pure light"],
    ["CATALYST","Speeds up a chemical reaction"],
    ["ASTEROID","Rocky traveller orbiting the Sun"],
    ["DNA HELIX","Twisted ladder of genetic code"],
    ["RENDERING","Drawing 3D scenes onto pixels"],
    ["TERMINAL","Text command interface for devs"],
    ["FREQUENCY","Waves passing per second in hertz"]
  ]},
  {id:"hard",ico:"🧠",name:"Hard & Tricky",words:[
    ["JAZZ","Improvised brass music with double Z"],
    ["SPHINX","Riddle-loving mythic guardian"],
    ["RHYTHM","Musical beat with no standard vowels"],
    ["QUARTZ","Crystalline watchkeeping mineral"],
    ["ZEPPELIN","Giant rigid airship of old"],
    ["PHARAOH","Ancient ruler of Egypt"],
    ["OXYGEN","Element we breathe every second"],
    ["LABYRINTH","Twisting impossible maze"],
    ["CRYPTIC","Mysterious puzzle full of hidden clues"],
    ["PSYCHOLOGY","Study of the human mind"],
    ["KALEIDOSCOPE","Mirrored tube of shifting patterns"],
    ["VORTEX","Whirling spiral of wind or water"],
    ["ARCHIPELAGO","Chain of scattered ocean islands"],
    ["MNEMONIC","Memory trick for recalling lists"],
    ["PNEUMONIA","Tricky silent-P lung word"],
    ["XYLOPHONE","Wooden bars struck with mallets"],
    ["BUZZARD","Soaring bird with double Z"],
    ["EQUINOX","Day and night of equal length"],
    ["SILHOUETTE","Dark outline against bright light"],
    ["RENDEZVOUS","French word for a secret meeting"],
    ["CHAMELEON","Master of reptile camouflage"],
    ["BLIZZARD","Fierce blinding winter snowstorm"],
    ["GLYPH","Carved ancient symbol"],
    ["PARADOX","Statement that contradicts itself"],
    ["FJORD","Steep glacier-carved sea inlet"],
    ["SYMPHONY","Full orchestra multi-part work"],
    ["QUIZZICAL","Puzzled raised-eyebrow look"],
    ["HYPOTHESIS","Testable scientific prediction"],
    ["CATASTROPHE","Sudden dramatic disaster"],
    ["ESPRESSO","Short dark Italian caffeine hit"]
  ]}
];
const HM_KB_ROWS=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"];

let hmCfg=(()=>{
  try{
    const s=JSON.parse(localStorage.getItem(HM_CFG_KEY)||"null");
    if(s&&typeof s==="object")return {
      packId:typeof s.packId==="string"?s.packId:"mix",
      maxWrong:[5,6,7,8].includes(+s.maxWrong)?+s.maxWrong:6,
      allowHint:s.allowHint!==false,
      bestStreak:+s.bestStreak||0,
      wins:+s.wins||0
    };
  }catch(_){}
  return {packId:"mix",maxWrong:6,allowHint:true,bestStreak:0,wins:0};
})();
function hmSaveCfg(){try{localStorage.setItem(HM_CFG_KEY,JSON.stringify(hmCfg))}catch(_){}}

let hmOff=null,hmOffSetupMode="solo",hmOffPlayers=["Player 1","Player 2"],hmOffRounds=3,hmSolveOpen=false;
let hmRoom="",hmHost=false,hmSyncErr=false,hmJoinCode="",hmBusy=false;
let hmMeta={},hmOnPlayers={},hmOnState={},hmOnMySecret=null,hmUn=[],hmLastProcessedSeq=0;
let hmOnCustomWord="",hmOnCustomHint="",hmOnSolveText="";

function hmR(p){return ref(db,"rooms/"+hmRoom+"/"+p)}
function hmOnIds(){return Object.keys(hmOnPlayers||{}).sort()}
function hmOnName(id){return hmOnPlayers[id]?.name||"Player"}
const HM_KB_ROWS_FA=["ضصثقفغعهخحجچ","شسیبلاتنمکگ","ظطزژرذدپوآ"];
function hmIsFaWord(w){return /[\u0600-\u06FF]/.test(String(w||""))}
function hmCleanWord(raw){
  let s=String(raw||"").replace(/ك/g,"ک").replace(/ي|ى/g,"ی").replace(/\u200c/g," ");
  if(hmIsFaWord(s))return s.replace(/[^\u0600-\u06FF \-]/g,"").replace(/\s+/g," ").trim().slice(0,26);
  return s.toUpperCase().replace(/[^A-Z \-']/g,"").replace(/\s+/g," ").trim().slice(0,26);
}
function hmPickRandomWord(packId,usedWords){
  const used=new Set((usedWords||[]).map(x=>String(x).toUpperCase()));
  const lang=(typeof H.chifLang!=="undefined"&&!hmRoom)?H.chifLang:"en";
  const srcPacks=(lang==="fa"&&typeof CHIF_HM_FA!=="undefined")?CHIF_HM_FA:((lang==="fr"&&typeof CHIF_HM_FR!=="undefined")?CHIF_HM_FR:HM_PACKS);
  const packs=packId==="mix"?srcPacks.filter(p=>p.words):[srcPacks.find(p=>p.id===packId)||srcPacks.find(p=>p.words)||srcPacks[0]];
  const pool=[];
  packs.forEach(p=>(p.words||[]).forEach(([w,h])=>pool.push({word:hmIsFaWord(w)?w:w.toUpperCase(),hint:h,cat:p.ico+" "+p.name})));
  const avail=pool.filter(x=>!used.has(x.word.toUpperCase()));
  const src=avail.length?avail:pool;
  return src[Math.random()*src.length|0];
}
function hmComputeMask(word,guessed){
  const g=new Set(guessed||[]);
  const raw=hmIsFaWord(word)?String(word||""):String(word||"").toUpperCase();
  return [...raw].map(ch=>{
    if(!/[A-Z\u0600-\u06FF]/.test(ch))return ch;
    return g.has(ch)?ch:"_";
  });
}
function hmIsSolved(word,guessed){
  const g=new Set(guessed||[]);
  const raw=hmIsFaWord(word)?String(word||""):String(word||"").toUpperCase();
  const letters=[...raw].filter(ch=>/[A-Z\u0600-\u06FF]/.test(ch));
  return letters.length>0&&letters.every(ch=>g.has(ch));
}
function hmStopOnline(){
  hmUn.forEach(u=>{try{u()}catch(_){}});hmUn=[];
}
function hmStopAll(){
  hmStopOnline();
  hmRoom="";hmHost=false;hmSyncErr=false;hmMeta={};hmOnPlayers={};hmOnState={};hmOnMySecret=null;hmLastProcessedSeq=0;
  hmOff=null;hmSolveOpen=false;
}
function hmOpenGame(){
  scStopOffTimers();scStopOnline();wsStopAll();hmStopAll();
  ppErr="";scCustomOpen=false;scHowOpen=false;ppScreen="hm-start";ppRender();
}

// Hand-drawn Ink Gallows SVG (scales cleanly to 5, 6, 7, or 8 maxWrong!)
function hmGallowsSvg(wrongCount,maxWrong,status){
  const mw=Math.max(5,Math.min(8,+maxWrong||6));
  // Map wrongCount/maxWrong cleanly onto up to 8 drawable stages
  const ratio=wrongCount/mw;
  const stage=wrongCount<=0?0:(wrongCount>=mw?8:Math.max(1,Math.min(7,Math.round(ratio*6))));
  // For classic 6 lives: 1=head, 2=body, 3=L-arm, 4=R-arm, 5=L-leg, 6=R-leg (dead)
  // For 7/8 lives: extra steps show top brace & rope tightening first!
  let showHead,showBody,showLArm,showRArm,showLLeg,showRLeg,showBrace=true,showRope=true;
  if(mw===6){
    showHead=wrongCount>=1;showBody=wrongCount>=2;showLArm=wrongCount>=3;showRArm=wrongCount>=4;showLLeg=wrongCount>=5;showRLeg=wrongCount>=6;
  }else if(mw===5){
    showHead=wrongCount>=1;showBody=wrongCount>=2;showLArm=wrongCount>=3;showRArm=wrongCount>=3;showLLeg=wrongCount>=4;showRLeg=wrongCount>=5;
  }else if(mw===7){
    showRope=wrongCount>=1;showHead=wrongCount>=2;showBody=wrongCount>=3;showLArm=wrongCount>=4;showRArm=wrongCount>=5;showLLeg=wrongCount>=6;showRLeg=wrongCount>=7;
  }else{
    showBrace=wrongCount>=1;showRope=wrongCount>=2;showHead=wrongCount>=3;showBody=wrongCount>=4;showLArm=wrongCount>=5;showRArm=wrongCount>=6;showLLeg=wrongCount>=7;showRLeg=wrongCount>=8;
  }
  const dead=status==="lost"||wrongCount>=mw;
  const won=status==="won";
  return '<svg class="hm-gallows-svg" viewBox="0 0 180 190" aria-hidden="true">'
    // Base, Upright, Top Beam (always drawn on paper)
    +'<path class="hm-ink" d="M18 176 L112 174" stroke-width="7"/>'
    +'<path class="hm-ink" d="M44 174 L44 20" stroke-width="7"/>'
    +'<path class="hm-ink" d="M40 22 L128 20" stroke-width="7"/>'
    +(showBrace?'<path class="hm-ink" d="M45 56 L78 22" stroke-width="5.5"/>':'')
    +(showRope?'<path class="hm-ink rope" d="M122 22 L122 48" stroke-width="4.5"/>':'')
    +(showHead?'<circle class="hm-ink body draw-in" cx="122" cy="67" r="18" stroke-width="5"/>':'')
    +(dead?'<path class="hm-ink dead" d="M114 62 L119 67 M119 62 L114 67 M125 62 L130 67 M130 62 L125 67 M115 76 Q122 71 129 76" stroke-width="2.6"/>':'')
    +(won&&showHead?'<path class="hm-ink" style="stroke:#15803d" d="M116 64 L116 64.5 M128 64 L128 64.5 M115 72 Q122 78 129 72" stroke-width="3"/>':'')
    +(showBody?'<path class="hm-ink body draw-in" d="M122 86 L122 132" stroke-width="5"/>':'')
    +(showLArm?'<path class="hm-ink body draw-in" d="M122 98 L98 118" stroke-width="4.8"/>':'')
    +(showRArm?'<path class="hm-ink body draw-in" d="M122 98 L146 118" stroke-width="4.8"/>':'')
    +(showLLeg?'<path class="hm-ink body draw-in" d="M122 132 L102 162" stroke-width="4.8"/>':'')
    +(showRLeg?'<path class="hm-ink body draw-in" d="M122 132 L142 162" stroke-width="4.8"/>':'')
    +'</svg>';
}

function hmWordTilesHtml(maskArr,revealFullWord,lastLetter){
  const chars=revealFullWord?[...String(revealFullWord).toUpperCase()]:(maskArr||[]);
  const words=[];
  let cur=[];
  chars.forEach((ch,i)=>{
    if(ch===" "){if(cur.length){words.push(cur);cur=[]}}
    else cur.push({ch,origMask:maskArr?.[i]||ch});
  });
  if(cur.length)words.push(cur);
  const isFaTile=hmIsFaWord(revealFullWord||(maskArr||[]).join(""))||(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"&&!hmRoom);
  return '<div class="hm-word-wrap'+(isFaTile?' is-fa':'')+'">'+words.map(w=>'<span class="hm-word-chunk">'+w.map(item=>{
    const isAlpha=/[A-Z\u0600-\u06FF]/.test(item.ch)||item.ch==="_";
    if(!isAlpha)return '<span class="hm-slot punct">'+scEsc(item.ch)+'</span>';
    const shown=item.ch==="_"?"":item.ch;
    const isMissed=Boolean(revealFullWord&&item.origMask==="_");
    const isPop=Boolean(!revealFullWord&&shown&&lastLetter&&shown===lastLetter);
    return '<span class="hm-slot'+(isMissed?' missed':'')+(isPop?' pop':'')+'">'+scEsc(shown)+'</span>';
  }).join("")+'</span>').join("")+'</div>';
}

function hmKeyboardHtml(guessed,wrongLetters,canTap,actName){
  const gSet=new Set(guessed||[]);
  const wSet=new Set(wrongLetters||[]);
  const useFaKb=(!hmRoom&&((hmOff&&hmIsFaWord(hmOff.word))||(typeof H.chifLang!=="undefined"&&H.chifLang==="fa")));
  const rows=useFaKb?HM_KB_ROWS_FA:HM_KB_ROWS;
  return '<div class="hm-kb'+(useFaKb?' is-fa':'')+'">'+rows.map(row=>'<div class="hm-kb-row">'+[...row].map(ch=>{
    const used=gSet.has(ch);
    const isMiss=wSet.has(ch);
    const cls="hm-key"+(used?(isMiss?" miss":" hit"):(!canTap?" locked":""));
    return '<button type="button" class="'+cls+'" data-pp="'+actName+'" data-v="'+ch+'" '+(used||!canTap?'disabled':'')+'>'+ch+'</button>';
  }).join("")+'</div>').join("")+'</div>';
}

// ---------- OFFLINE HANGMAN ----------
function hmOffStartSolo(){
  const pick=hmPickRandomWord(hmCfg.packId,[]);
  hmOff={
    mode:"solo",round:1,totalRounds:999,streak:0,
    maxWrong:hmCfg.maxWrong,allowHint:hmCfg.allowHint,
    word:pick.word,hint:pick.hint,cat:pick.cat,hintShown:false,
    guessed:[],wrong:[],lastLetter:"",usedWords:[pick.word],
    phase:"playing",status:""
  };
  hmSolveOpen=false;
  ppScreen="hm-off-game";ppRender();
}
function hmOffNextSolo(){
  if(!hmOff)return;
  const pick=hmPickRandomWord(hmCfg.packId,hmOff.usedWords);
  hmOff.round++;hmOff.word=pick.word;hmOff.hint=pick.hint;hmOff.cat=pick.cat;
  hmOff.hintShown=false;hmOff.guessed=[];hmOff.wrong=[];hmOff.lastLetter="";
  hmOff.usedWords.push(pick.word);hmOff.phase="playing";hmOff.status="";
  hmSolveOpen=false;
  if(window.CHIF_SFX)window.CHIF_SFX.play("cardDeal");
  ppRender();
}
function hmOffStartPass(){
  const names=hmOffPlayers.map((n,i)=>String(n||"").trim()||("Player "+(i+1)));
  const scores={};names.forEach((_,i)=>scores[i]=0);
  hmOff={
    mode:"pass",players:names,scores,round:1,totalRounds:hmOffRounds*names.length,
    setterIdx:0,maxWrong:hmCfg.maxWrong,allowHint:true,
    word:"",hint:"",cat:"✍️ Custom Word",hintShown:false,
    guessed:[],wrong:[],lastLetter:"",usedWords:[],
    phase:"set-word",status:"",draftWord:"",draftHint:""
  };
  hmSolveOpen=false;
  ppScreen="hm-off-game";ppRender();
}
function hmOffGuessLetter(ch){
  if(!hmOff||hmOff.phase!=="playing")return;
  ch=String(ch||"").toUpperCase();
  if(!/^[A-Z]$/.test(ch)||hmOff.guessed.includes(ch))return;
  hmOff.guessed.push(ch);
  hmOff.lastLetter=ch;
  if(hmOff.word.includes(ch)){
    if(window.CHIF_SFX)window.CHIF_SFX.play("penWrite");
    if(hmIsSolved(hmOff.word,hmOff.guessed)){
      hmOff.phase="roundover";hmOff.status="won";
      if(hmOff.mode==="solo"){
        hmOff.streak++;hmCfg.wins++;
        if(hmOff.streak>hmCfg.bestStreak)hmCfg.bestStreak=hmOff.streak;
        hmSaveCfg();
      }else{
        hmOff.players.forEach((_,i)=>{if(i!==hmOff.setterIdx)hmOff.scores[i]=(hmOff.scores[i]||0)+2});
      }
      if(window.CHIF_SFX)window.CHIF_SFX.play("win");
    }
  }else{
    hmOff.wrong.push(ch);
    if(window.CHIF_SFX)window.CHIF_SFX.play("penWrong");
    if(hmOff.wrong.length>=hmOff.maxWrong){
      hmOff.phase="roundover";hmOff.status="lost";
      if(hmOff.mode==="solo"){hmOff.streak=0}
      else{hmOff.scores[hmOff.setterIdx]=(hmOff.scores[hmOff.setterIdx]||0)+3}
      if(window.CHIF_SFX)window.CHIF_SFX.play("lose");
    }
  }
  ppRender();
}
function hmOffSolveAttempt(raw){
  if(!hmOff||hmOff.phase!=="playing")return;
  const g=hmCleanWord(raw);
  if(!g)return;
  if(g===hmOff.word){
    [...hmOff.word].forEach(c=>{if(/[A-Z]/.test(c)&&!hmOff.guessed.includes(c))hmOff.guessed.push(c)});
    hmOff.phase="roundover";hmOff.status="won";hmSolveOpen=false;
    if(hmOff.mode==="solo"){
      hmOff.streak++;hmCfg.wins++;
      if(hmOff.streak>hmCfg.bestStreak)hmCfg.bestStreak=hmOff.streak;
      hmSaveCfg();
    }else{
      hmOff.players.forEach((_,i)=>{if(i!==hmOff.setterIdx)hmOff.scores[i]=(hmOff.scores[i]||0)+3});
    }
    if(window.CHIF_SFX)window.CHIF_SFX.play("win");
  }else{
    hmOff.wrong.push("✕");
    if(window.CHIF_SFX)window.CHIF_SFX.play("penWrong");
    if(hmOff.wrong.length>=hmOff.maxWrong){
      hmOff.phase="roundover";hmOff.status="lost";hmSolveOpen=false;
      if(hmOff.mode==="solo")hmOff.streak=0;
      else hmOff.scores[hmOff.setterIdx]=(hmOff.scores[hmOff.setterIdx]||0)+3;
      if(window.CHIF_SFX)window.CHIF_SFX.play("lose");
    }else{
      catShowToast("Not '"+g+"' — +1 ink stroke!");
    }
  }
  ppRender();
}

// ---------- ONLINE HANGMAN (USES DEPLOYED scState / scAnswers / scVotes) ----------
async function hmOnCreate(){
  if(hmBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  hmBusy=true;ppRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const meta={
      hostUid:H.uid,gameType:"hangman",
      mode:"setter",packId:hmCfg.packId||"mix",
      maxWrong:hmCfg.maxWrong||6,totalRounds:5
    };
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/scState"),{hostUid:H.uid,phase:"waiting",round:0,actionSeq:0});
    hmHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("hangman",code,true,p);
    await hmOnSync(code,true);
  }finally{hmBusy=false;if(ppScreen==="hm-on-create")ppRender();}
}
async function hmOnJoin(){
  if(hmBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  hmBusy=true;ppRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("hm-code")?.value||hmJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="hangman")throw Error("That Hangman room was not found.");
    hmRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st;
    try{st=await get(ref(db,"rooms/"+code+"/scState"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));hmRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));hmRoom="";throw Error("That room has closed.")}
    hmHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("hangman",code,false,p);
    await hmOnSync(code,false);
  }finally{hmBusy=false;if(ppScreen==="hm-on-join")ppRender();}
}
async function hmOnLeave(){
  const wasHost=hmHost,rCode=hmRoom;
  clearSession();stopPresence();hmStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/scState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  ppMain();
}
async function hmOnSync(code,isHost){
  hmStopOnline();
  hmRoom=code;hmHost=isHost;hmSyncErr=false;ppErr="";hmLastProcessedSeq=0;hmSolveOpen=false;
  hmOnCustomWord="";hmOnCustomHint="";hmOnSolveText="";
  ppScreen="hm-on-lobby";

  hmUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="hangman"){ppMain();return}
    hmMeta=s.val()||{};
    if(ppScreen==="hm-on-lobby")queueDraw("pp",ppRender);
  },e=>{ppErr="Room error: "+e.message;hmSyncErr=true;queueDraw("pp",ppRender)}));

  hmUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    hmOnPlayers=chifActivePlayersMap(s.val());
    if(ppScreen==="hm-on-lobby"||ppScreen==="hm-on-game")queueDraw("pp",ppRender);
  }));

  hmUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    const prev=hmOnState||{};
    const st=s.val()||{};
    hmOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();hmStopAll();
      ppScreen="hm-on-start";ppErr="The host closed the Hangman room.";ppRender();return;
    }
    if(st.phase==="waiting"){ppScreen="hm-on-lobby";queueDraw("pp",ppRender);return}
    ppScreen="hm-on-game";
    if(st.lastEventTs&&st.lastEventTs!==prev.lastEventTs){
      if(st.status==="won"&&prev.status!=="won"){window.CHIF_SFX?.play("win");if(typeof chifRewardFromScoreMap==="function"&&st.scores)chifRewardFromScoreMap("hm_"+code+"_"+(st.round||1),st.scores,Object.keys(hmOnPlayers||{}),"Hangman");}
      else if(st.status==="lost"&&prev.status!=="lost")window.CHIF_SFX?.play("lose");
      else if(st.lastHit===true)window.CHIF_SFX?.play("penWrite");
      else if(st.lastHit===false)window.CHIF_SFX?.play("penWrong");
    }
    queueDraw("pp",ppRender);
  }));

  hmUn.push(onValue(ref(db,"rooms/"+code+"/scVotes/action"),s=>{
    const act=s.val();
    if(!act||!hmRoom)return;
    chifFailoverRun("hm:"+code,act.byUid===H.uid,hmHost,()=>hmHostProcessAction(act));
  }));
  ppRender();
}

async function hmHostStartRound(isFresh){
  if(!hmHost||!hmRoom)return;
  const ids=hmOnIds();
  if(ids.length<2&&hmMeta.mode!=="auto")throw Error("Need at least 2 players for Rotating Setter (or switch mode to Auto Wordmaster!).");
  if(ids.length<1)throw Error("Waiting for players to join.");
  const nextRound=isFresh?1:((+hmOnState.round||0)+1);
  const totalRounds=+hmMeta.totalRounds||5;
  const maxWrong=+hmMeta.maxWrong||6;
  const mode=hmMeta.mode==="auto"?"auto":"setter";
  const scores=isFresh?{}:{...(hmOnState.scores||{})};
  ids.forEach(id=>{if(scores[id]==null)scores[id]=0});
  const usedWords=isFresh?[]:(Array.isArray(hmOnState.usedWords)?[...hmOnState.usedWords]:[]);
  await remove(hmR("scVotes/action")).catch(()=>{});

  if(mode==="auto"){
    const pick=hmPickRandomWord(hmMeta.packId||"mix",usedWords);
    usedWords.push(pick.word);
    await set(hmR("scAnswers/"+nextRound+"/"+H.uid),{word:pick.word,hint:pick.hint,cat:pick.cat});
    const order=ids;
    await set(hmR("scState"),{
      hostUid:H.uid,phase:"playing",mode:"auto",round:nextRound,totalRounds,maxWrong,
      setterUid:"",order,turnIdx:0,turnUid:order[0]||"",
      mask:hmComputeMask(pick.word,[]),hint:pick.hint,cat:pick.cat,hintShown:false,
      guessed:[],wrong:[],lastLetter:"",status:"",secretWord:"",
      scores,usedWords,actionSeq:(+hmOnState.actionSeq||0)+1,
      lastEvent:"🤖 Wordmaster picked a word — "+hmOnName(order[0])+" guesses first!",lastEventTs:Date.now()
    });
  }else{
    const setterUid=ids[(nextRound-1)%ids.length];
    const guessers=ids.filter(id=>id!==setterUid);
    await set(hmR("scState"),{
      hostUid:H.uid,phase:"setting",mode:"setter",round:nextRound,totalRounds,maxWrong,
      setterUid,order:guessers,turnIdx:0,turnUid:guessers[0]||"",
      mask:[],hint:"",cat:"",hintShown:false,
      guessed:[],wrong:[],lastLetter:"",status:"",secretWord:"",
      scores,usedWords,actionSeq:(+hmOnState.actionSeq||0)+1,
      lastEvent:"✍️ Waiting for "+hmOnName(setterUid)+" to choose a secret word…",lastEventTs:Date.now()
    });
  }
}

async function hmOnSubmitSecretWord(wordRaw,hintRaw,catLabel){
  if(!hmRoom||!hmOnState.round)return;
  const word=hmCleanWord(wordRaw);
  if(word.replace(/[^A-Z]/g,"").length<2)throw Error("Word must have at least 2 letters.");
  const hint=String(hintRaw||"").trim().slice(0,70);
  const cat=catLabel||"✍️ Custom Word";
  const rnd=+hmOnState.round;
  hmOnMySecret={word,hint,cat};
  await set(hmR("scAnswers/"+rnd+"/"+H.uid),{word,hint,cat,ts:Date.now()});
  await set(hmR("scVotes/action"),{type:"hm-word-ready",byUid:H.uid,round:rnd,seq:+hmOnState.actionSeq||0,ts:Date.now()});
  hmOnCustomWord="";hmOnCustomHint="";
}

async function hmOnSendAction(payload){
  if(!hmRoom)return;
  await set(hmR("scVotes/action"),{...payload,byUid:H.uid,seq:+hmOnState.actionSeq||0,ts:Date.now()});
}

async function hmHostProcessAction(act){
  const st=(hmOnState&&+hmOnState.actionSeq===+act.seq)?hmOnState:((await get(hmR("scState"))).val()||{});
  const seq=+st.actionSeq||0;
  if(+act.seq!==seq||seq<=hmLastProcessedSeq)return;
  hmLastProcessedSeq=seq;
  await remove(hmR("scVotes/action")).catch(()=>{});

  const rnd=+st.round||1;
  const now=Date.now();
  const scores={...(st.scores||{})};

  if(act.type==="hm-word-ready"&&st.phase==="setting"&&act.byUid===st.setterUid){
    const secSnap=await get(hmR("scAnswers/"+rnd+"/"+st.setterUid));
    const sec=secSnap.val();
    if(!sec||!sec.word)return;
    const word=hmCleanWord(sec.word);
    const order=Array.isArray(st.order)?st.order:[];
    const usedWords=Array.isArray(st.usedWords)?[...st.usedWords,word]:[word];
    await update(hmR("scState"),{
      phase:"playing",
      mask:hmComputeMask(word,[]),hint:sec.hint||"",cat:sec.cat||"✍️ Custom Word",hintShown:false,
      guessed:[],wrong:[],lastLetter:"",status:"",secretWord:"",
      turnIdx:0,turnUid:order[0]||"",usedWords,actionSeq:seq+1,
      lastEvent:"✍️ "+hmOnName(st.setterUid)+" locked the word! "+hmOnName(order[0])+" guesses first.",lastEventTs:now
    });
    return;
  }

  if(st.phase!=="playing")return;
  const secretOwner=st.mode==="auto"?st.hostUid:st.setterUid;
  const secSnap=await get(hmR("scAnswers/"+rnd+"/"+secretOwner));
  const word=hmCleanWord(secSnap.val()?.word||"");
  if(!word)return;
  const order=(Array.isArray(st.order)?st.order:[]).filter(id=>hmOnPlayers[id]);
  if(!order.length)return;
  if(act.byUid!==st.turnUid&&act.type!=="hm-hint")return;

  if(act.type==="hm-hint"&&st.hint&&!st.hintShown){
    await update(hmR("scState"),{
      hintShown:true,actionSeq:seq+1,
      lastEvent:"💡 "+hmOnName(act.byUid)+" revealed the hint!",lastEventTs:now
    });
    return;
  }

  const guessed=Array.isArray(st.guessed)?[...st.guessed]:[];
  const wrong=Array.isArray(st.wrong)?[...st.wrong]:[];
  const maxWrong=+st.maxWrong||6;
  const curIdx=Math.max(0,order.indexOf(act.byUid));
  const nextIdx=(curIdx+1)%order.length;
  const isFinalRound=rnd>=(+st.totalRounds||5);

  if(act.type==="hm-guess"){
    const ch=String(act.letter||"").toUpperCase();
    if(!/^[A-Z]$/.test(ch)||guessed.includes(ch))return;
    guessed.push(ch);
    const hit=word.includes(ch);
    if(hit){
      scores[act.byUid]=(scores[act.byUid]||0)+1;
      const solved=hmIsSolved(word,guessed);
      if(solved){
        scores[act.byUid]=(scores[act.byUid]||0)+2;
        await update(hmR("scState"),{
          phase:isFinalRound?"finished":"roundover",status:"won",secretWord:word,
          mask:hmComputeMask(word,guessed),guessed,wrong,lastLetter:ch,lastHit:true,
          scores,actionSeq:seq+1,
          lastEvent:"🎉 "+hmOnName(act.byUid)+" solved '"+word+"' (+3 pts)!",lastEventTs:now
        });
      }else{
        await update(hmR("scState"),{
          mask:hmComputeMask(word,guessed),guessed,wrong,lastLetter:ch,lastHit:true,
          scores,actionSeq:seq+1,
          lastEvent:"✓ "+hmOnName(act.byUid)+" found '"+ch+"' (+1 pt) — goes again!",lastEventTs:now
        });
      }
    }else{
      wrong.push(ch);
      if(wrong.length>=maxWrong){
        if(st.setterUid)scores[st.setterUid]=(scores[st.setterUid]||0)+3;
        await update(hmR("scState"),{
          phase:isFinalRound?"finished":"roundover",status:"lost",secretWord:word,
          mask:hmComputeMask(word,guessed),guessed,wrong,lastLetter:ch,lastHit:false,
          scores,actionSeq:seq+1,
          lastEvent:"💀 Out of tries! The word was '"+word+"'"+(st.setterUid?" ("+hmOnName(st.setterUid)+" +3 pts)":"")+".",lastEventTs:now
        });
      }else{
        await update(hmR("scState"),{
          mask:hmComputeMask(word,guessed),guessed,wrong,lastLetter:ch,lastHit:false,
          turnIdx:nextIdx,turnUid:order[nextIdx],actionSeq:seq+1,
          lastEvent:"✕ No '"+ch+"' — "+hmOnName(order[nextIdx])+"'s turn!",lastEventTs:now
        });
      }
    }
    return;
  }

  if(act.type==="hm-solve"){
    const attempt=hmCleanWord(act.guess||"");
    if(!attempt)return;
    if(attempt===word){
      [...word].forEach(c=>{if(/[A-Z]/.test(c)&&!guessed.includes(c))guessed.push(c)});
      scores[act.byUid]=(scores[act.byUid]||0)+3;
      await update(hmR("scState"),{
        phase:isFinalRound?"finished":"roundover",status:"won",secretWord:word,
        mask:hmComputeMask(word,guessed),guessed,wrong,lastLetter:"",lastHit:true,
        scores,actionSeq:seq+1,
        lastEvent:"⚡ "+hmOnName(act.byUid)+" nailed the full solve '"+word+"' (+3 pts)!",lastEventTs:now
      });
    }else{
      wrong.push("✕");
      if(wrong.length>=maxWrong){
        if(st.setterUid)scores[st.setterUid]=(scores[st.setterUid]||0)+3;
        await update(hmR("scState"),{
          phase:isFinalRound?"finished":"roundover",status:"lost",secretWord:word,
          mask:hmComputeMask(word,guessed),guessed,wrong,lastLetter:"",lastHit:false,
          scores,actionSeq:seq+1,
          lastEvent:"💀 Wrong solve ('"+attempt+"')! The word was '"+word+"'.",lastEventTs:now
        });
      }else{
        await update(hmR("scState"),{
          guessed,wrong,lastLetter:"",lastHit:false,
          turnIdx:nextIdx,turnUid:order[nextIdx],actionSeq:seq+1,
          lastEvent:"✕ '"+attempt+"' wasn't it (+1 stroke) — "+hmOnName(order[nextIdx])+"'s turn!",lastEventTs:now
        });
      }
    }
  }
}

// ---------- HANGMAN RENDERER ----------
function hmRender(){
  if(ppScreen==="hm-start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("hangman")
      ?('<div class="sc-hero-thumb">'+window.CHIF_ART.imgHtml("hangman","","Hangman")+'</div>')
      :'<div class="sc-hero-thumb" style="display:grid;place-items:center;font-size:34px">✍️</div>';
    ppMount(
      '<div class="hm-hero">'+artThumb+'<div class="sc-hero-copy"><small>RULED NOTEBOOK · OFFLINE &amp; ONLINE</small><b>Hangman</b><p>Hand-drawn ink gallows on ruled paper. Chase a Solo Streak, challenge friends in Pass &amp; Play, or host an Online room!</p></div></div>'
      +'<div class="sc-mode-cards">'
      +'<button type="button" class="sc-mode-card m-off" data-pp="hm-go-off"><div class="sc-mode-ico">📝</div><div><b>Offline Notebook (Solo &amp; Pass-Play)</b><small>Solo streak across 8 themed word packs, or Pass &amp; Play where each player secretly sets a custom word!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="sc-mode-card m-on" data-pp="hm-go-on"><div class="sc-mode-ico">🌐</div><div><b>Online Multiplayer (2–10 Phones)</b><small>Host a 7-char room with Rotating Word Setters or Auto Wordmaster, live scores &amp; full-word solve bonuses!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>'
      +(hmCfg.bestStreak?'<div class="sec" style="display:flex;justify-content:space-between;align-items:center"><span>🔥 Solo Best Streak</span><b style="color:var(--ac);font-size:18px">'+hmCfg.bestStreak+' in a row · '+hmCfg.wins+' solved</b></div>':'')
    );
    return;
  }

  if(ppScreen==="hm-off-setup"){
    const modeChips='<div class="chips">'
      +'<button type="button" class="chip '+(hmOffSetupMode==="solo"?'on':'')+'" data-pp="hm-off-mode" data-v="solo">🎯 Solo Streak</button>'
      +'<button type="button" class="chip '+(hmOffSetupMode==="pass"?'on':'')+'" data-pp="hm-off-mode" data-v="pass">👥 Pass &amp; Play</button>'
      +'</div>';
    const packChips=HM_PACKS.map(p=>'<button type="button" class="chip '+(hmCfg.packId===p.id?'on':'')+'" data-pp="hm-cfg-pack" data-v="'+p.id+'">'+p.ico+' '+scEsc(p.name)+'</button>').join("");
    const passSec=hmOffSetupMode==="pass"?(
      '<div class="sec"><h3><span>Players ('+hmOffPlayers.length+'/8)</span></h3>'
      +hmOffPlayers.map((n,i)=>'<div class="row"><input data-hm-pl="'+i+'" value="'+scEsc(n)+'" placeholder="Player '+(i+1)+'" maxlength="16"><button type="button" class="ib" data-pp="hm-del-pl" data-i="'+i+'" '+(hmOffPlayers.length<=2?'disabled':'')+'>✕</button></div>').join("")
      +(hmOffPlayers.length<8?'<button type="button" class="btn ghost" style="margin:6px 0 0;padding:10px" data-pp="hm-add-pl">+ Add Player</button>':'')
      +'</div>'
      +'<div class="sec"><h3>Turns per Player as Word Setter</h3><div class="chips">'+[1,2,3].map(r=>'<button type="button" class="chip '+(hmOffRounds===r?'on':'')+'" data-pp="hm-pass-rounds" data-v="'+r+'">'+r+(r===1?' Turn Each':' Turns Each')+'</button>').join("")+'</div></div>'
    ):(
      '<div class="sec"><h3>Word Pack</h3><div class="chips">'+packChips+'</div></div>'
    );
    ppMount(
      '<div class="sec"><h3>Offline Mode</h3>'+modeChips+'</div>'
      +passSec
      +'<div class="sec"><h3>Wrong Guesses Allowed</h3><div class="chips">'
      +[5,6,7,8].map(n=>'<button type="button" class="chip '+(hmCfg.maxWrong===n?'on':'')+'" data-pp="hm-cfg-lives" data-v="'+n+'">'+(n===5?'🔥 5 (Hard)':n===6?'✍️ 6 (Classic)':n===7?'7 (Fair)':'8 (Relaxed)')+'</button>').join("")
      +'</div></div>'
      +'<button type="button" class="btn" data-pp="hm-off-start">'+(hmOffSetupMode==="solo"?'✍️ Start Solo Hangman':'✍️ Start Pass &amp; Play')+'</button>'
    );
    return;
  }

  if(ppScreen==="hm-off-game"&&hmOff){
    if(hmOff.phase==="set-word"){
      const setter=hmOff.players[hmOff.setterIdx];
      ppMount(scClipboardWrap(
        '<div style="text-align:center;padding:8px 0 10px">'
        +'<div class="sc-round-kicker">ROUND '+hmOff.round+' OF '+hmOff.totalRounds+' · PASS PHONE TO</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:26px;color:#14284b;margin:4px 0 6px">✍️ '+scEsc(setter)+'</h2>'
        +'<p style="font-size:13px;color:#475569;margin:0 0 12px">Keep the screen hidden! Type a secret word or roll a random one.</p>'
        +'</div>'
        +'<div class="sc-row"><div class="sc-row-head"><span class="sc-cat-lbl">Secret Word (letters &amp; spaces)</span></div>'
        +'<input id="hm-pass-word" class="sc-inp" autocomplete="off" maxlength="26" value="'+scEsc(hmOff.draftWord)+'" placeholder="e.g. CROISSANT or JURASSIC PARK"></div>'
        +'<div class="sc-row" style="margin-top:8px"><div class="sc-row-head"><span class="sc-cat-lbl">Optional Hint (sticky note)</span></div>'
        +'<input id="hm-pass-hint" class="sc-inp" autocomplete="off" maxlength="70" value="'+scEsc(hmOff.draftHint)+'" placeholder="e.g. Flaky French pastry"></div>'
        +'<div class="sc-sheet-actions">'
        +'<button type="button" class="sc-paper-btn outline" data-pp="hm-pass-rand">🎲 Random Word</button>'
        +'<button type="button" class="sc-paper-btn crimson" data-pp="hm-pass-lock">🔒 Lock Word &amp; Play</button>'
        +'</div>'
      ));
      return;
    }

    if(hmOff.phase==="over"){
      const rows=hmOff.players.map((n,i)=>({name:n,pts:hmOff.scores[i]||0})).sort((a,b)=>b.pts-a.pts);
      ppMount(scClipboardWrap(
        '<div style="text-align:center;padding:8px 0 12px"><div style="font-size:44px">🏆</div>'
        +'<div class="sc-round-kicker">FINAL NOTEBOOK SCORES</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:26px;color:#14284b;margin:4px 0">'+scEsc(rows[0].name)+' Wins!</h2></div>'
        +rows.map((r,i)=>'<div class="sc-score-row '+(i===0?'top1':'')+'"><b style="color:#b8382e;min-width:24px">#'+(i+1)+'</b><b style="color:#14284b">'+scEsc(r.name)+'</b><span class="sc-score-pts">'+r.pts+' pts</span></div>').join("")
        +'<div class="sc-sheet-actions"><button type="button" class="sc-paper-btn ink" data-pp="hm-off-start">Play Again</button><button type="button" class="sc-paper-btn outline" data-pp="hm-go-off">Setup</button></div>'
      ));
      return;
    }

    const left=Math.max(0,hmOff.maxWrong-hmOff.wrong.length);
    const lCls="hm-lives-pill"+(left<=1?" danger":left<=2?" warn":"");
    const mask=hmComputeMask(hmOff.word,hmOff.guessed);
    const over=hmOff.phase==="roundover";
    const headRight=hmOff.mode==="solo"
      ?('<span class="'+lCls+'">❤️ '+left+'/'+hmOff.maxWrong+' · 🔥 '+hmOff.streak+'</span>')
      :('<span class="'+lCls+'">❤️ '+left+'/'+hmOff.maxWrong+' · R'+hmOff.round+'/'+hmOff.totalRounds+'</span>');
    const hintBox=hmOff.hint?(
      hmOff.hintShown
        ?'<div class="hm-sticky"><small>📌 HINT</small>'+scEsc(hmOff.hint)+'</div>'
        :(!over?'<button type="button" class="sc-paper-btn outline" style="min-height:36px;padding:6px 10px;font-size:12px" data-pp="hm-off-hint">💡 Peek Hint</button>':'')
    ):'';
    const resultHtml=over?(
      '<div class="hm-result-stamp'+(hmOff.status==="lost"?' lost':'')+'">'
      +'<b>'+(hmOff.status==="won"?'🎉 Word Saved!':'💀 Hung on the Gallows!')+'</b>'
      +'<small>Answer: '+scEsc(hmOff.word)+(hmOff.mode==="pass"?(hmOff.status==="won"?' · Guessers +2 pts!':' · '+scEsc(hmOff.players[hmOff.setterIdx])+' +3 pts!'):'')+'</small>'
      +'</div>'
      +'<div class="sc-sheet-actions">'
      +(hmOff.mode==="solo"
        ?'<button type="button" class="sc-paper-btn emerald" data-pp="hm-off-next">✍️ Next Word →</button>'
        :'<button type="button" class="sc-paper-btn ink" data-pp="hm-pass-next">'+(hmOff.round>=hmOff.totalRounds?'🏆 Final Scores':'✍️ Next Setter →')+'</button>')
      +'</div>'
    ):(
      hmKeyboardHtml(hmOff.guessed,hmOff.wrong,true,"hm-key")
      +(hmSolveOpen
        ?'<div class="hm-solve-row"><input id="hm-solve-inp" maxlength="26" autocomplete="off" placeholder="Type full word…"><button type="button" class="sc-paper-btn crimson" style="flex:none;min-width:86px" data-pp="hm-off-solve-go">Solve</button><button type="button" class="sc-paper-btn outline" style="flex:none;min-width:44px;padding:0 10px" data-pp="hm-solve-tog">✕</button></div>'
        :'<div class="sc-sheet-actions" style="margin-top:8px;padding-top:8px"><button type="button" class="sc-paper-btn outline" data-pp="hm-solve-tog">⚡ Guess Full Word</button></div>')
    );

    ppMount(scClipboardWrap(
      '<div class="hm-top-bar"><span class="hm-cat-stamp">'+scEsc(hmOff.cat)+'</span>'+headRight+'</div>'
      +(hmOff.mode==="pass"?'<div class="hm-turn-strip setter"><span>✍️ Word set by '+scEsc(hmOff.players[hmOff.setterIdx])+'</span><span>Guessers: Solve!</span></div>':'')
      +'<div class="hm-stage-grid">'
        +'<div class="hm-gallows-box">'+hmGallowsSvg(hmOff.wrong.length,hmOff.maxWrong,hmOff.status)+'</div>'
        +'<div class="hm-side-info">'
          +hintBox
          +'<div class="hm-wrong-box"><small>Crossed Out ('+hmOff.wrong.length+'/'+hmOff.maxWrong+')</small><div class="hm-wrong-letters">'
          +(hmOff.wrong.length?hmOff.wrong.map(l=>'<span class="hm-wrong-ltr">'+scEsc(l)+'</span>').join(""):'<span style="font-size:12px;color:#94a3b8;font-style:italic">None yet</span>')
          +'</div></div>'
        +'</div>'
      +'</div>'
      +hmWordTilesHtml(mask,over?hmOff.word:"",hmOff.lastLetter)
      +resultHtml
    ));
    return;
  }

  if(ppScreen==="hm-on-start"){
    ppMount(
      '<div class="idg-intro"><b>🌐 Hangman Online</b><p>Host a live notebook room with a 7-character code! Take turns setting secret words (or let Wordmaster pick) while everyone guesses on their own phone.</p></div>'
      +'<button type="button" class="btn" data-pp="hm-on-hostform">Host Hangman Room</button>'
      +'<button type="button" class="btn ghost" data-pp="hm-on-joinform">Join Room with Code</button>'
    );
    return;
  }

  if(ppScreen==="hm-on-create"||ppScreen==="hm-on-join"){
    const isCreate=ppScreen==="hm-on-create";
    ppMount(
      '<div class="idg-entry-hero"><span>'+(isCreate?'HOST HANGMAN':'JOIN HANGMAN')+'</span><b>'+(isCreate?'Open a Hangman notebook':'Enter the room code')+'</b><p>'+(isCreate?'Create a live room and share the 7-character code.':'Use the 7-character code from the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="hm-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+scEsc(hmJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="btn" data-pp="'+(isCreate?'hm-on-make':'hm-on-join')+'" '+(hmBusy?'disabled':'')+'>'+(hmBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Hangman Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(ppScreen==="hm-on-lobby"&&hmRoom){
    const ids=hmOnIds();
    const mode=hmMeta.mode==="auto"?"auto":"setter";
    const packId=hmMeta.packId||"mix";
    const maxWrong=+hmMeta.maxWrong||6;
    const totalRounds=+hmMeta.totalRounds||5;
    const packName=HM_PACKS.find(p=>p.id===packId)?.name||"Everything Mix";
    const playersHtml=ids.map((id,i)=>{
      const pl=hmOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+scEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:'+SC_AV_COLORS[i%SC_AV_COLORS.length]+';color:#16112e;font-weight:950">'+scEsc((pl.name||"P")[0].toUpperCase())+'</div>';
      return '<div class="idg-player">'+av+'<b>'+scEsc(pl.name||"Player")+(id===hmMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
    }).join("");
    const settingsHtml=hmHost?(
      '<div class="sec"><h3>Word Mode</h3><div class="chips">'
      +'<button type="button" class="chip '+(mode==="setter"?'on':'')+'" data-pp="hm-on-set" data-k="mode" data-v="setter">👤 Rotating Word Setter</button>'
      +'<button type="button" class="chip '+(mode==="auto"?'on':'')+'" data-pp="hm-on-set" data-k="mode" data-v="auto">🤖 Auto Wordmaster</button>'
      +'</div></div>'
      +'<div class="sec"><h3>Word Pack (for Random / Auto)</h3><div class="chips">'
      +HM_PACKS.map(p=>'<button type="button" class="chip '+(packId===p.id?'on':'')+'" data-pp="hm-on-set" data-k="packId" data-v="'+p.id+'">'+p.ico+' '+scEsc(p.name)+'</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3>Lives &amp; Rounds</h3><div class="chips">'
      +[5,6,7,8].map(n=>'<button type="button" class="chip '+(maxWrong===n?'on':'')+'" data-pp="hm-on-set" data-k="maxWrong" data-v="'+n+'">❤️ '+n+' Tries</button>').join("")
      +'</div><div class="chips" style="margin-top:8px">'
      +[3,5,8].map(r=>'<button type="button" class="chip '+(totalRounds===r?'on':'')+'" data-pp="hm-on-set" data-k="totalRounds" data-v="'+r+'">'+r+' Rounds</button>').join("")
      +'</div></div>'
    ):('<div class="sec"><h3>Match Settings</h3><p class="idg-small" style="margin:0;line-height:1.6">✍️ <b>'+(mode==="auto"?'Auto Wordmaster':'Rotating Word Setter')+'</b> · Pack: <b>'+scEsc(packName)+'</b><br>❤️ <b>'+maxWrong+'</b> wrong guesses · <b>'+totalRounds+'</b> rounds</p></div>');

    const needMore=mode==="setter"&&ids.length<2;
    ppMount(
      '<div class="idg-intro"><p style="margin:0;text-align:center">ROOM CODE</p><div class="idg-code">'+scEsc(hmRoom)+'</div><p style="text-align:center">Hangman · Share with friends to join on their own phones</p></div>'
      +'<div class="sec"><h3>Players · '+ids.length+'</h3>'+playersHtml+'</div>'
      +settingsHtml
      +(hmHost
        ?'<button type="button" class="btn" data-pp="hm-on-start" '+(needMore?'disabled':'')+'>'+(needMore?'Need 2+ Players (or pick Auto Wordmaster)':'✍️ Start Hangman Match')+'</button>'
        :'<div class="cg-wait-box">Waiting for '+scEsc(hmOnName(hmMeta.hostUid))+' to start the match…</div>')
      +'<button type="button" class="btn ghost" data-pp="hm-on-leave">'+(hmHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(ppScreen==="hm-on-game"&&hmRoom){
    const st=hmOnState||{};
    const phase=st.phase||"playing";
    const rnd=+st.round||1,totalR=+st.totalRounds||5;
    const isSetter=Boolean(st.setterUid&&st.setterUid===H.uid);
    const ids=hmOnIds();
    const scores=st.scores||{};

    if(phase==="setting"){
      if(isSetter){
        ppMount(scClipboardWrap(
          '<div style="text-align:center;padding:6px 0 10px">'
          +'<div class="sc-round-kicker">ONLINE ROUND '+rnd+' OF '+totalR+' · YOUR TURN TO SET</div>'
          +'<h2 style="font-family:Georgia,serif;font-size:24px;color:#14284b;margin:4px 0">✍️ Pick a Secret Word</h2>'
          +'<p style="font-size:12.5px;color:#475569;margin:0">Everyone else will try to guess it before the gallows finishes!</p></div>'
          +'<div class="sc-row"><div class="sc-row-head"><span class="sc-cat-lbl">Secret Word</span></div>'
          +'<input id="hm-on-word" class="sc-inp" autocomplete="off" maxlength="26" value="'+scEsc(hmOnCustomWord)+'" placeholder="Type your word…"></div>'
          +'<div class="sc-row" style="margin-top:8px"><div class="sc-row-head"><span class="sc-cat-lbl">Optional Hint</span></div>'
          +'<input id="hm-on-hint" class="sc-inp" autocomplete="off" maxlength="70" value="'+scEsc(hmOnCustomHint)+'" placeholder="Short clue for the sticky note"></div>'
          +'<div class="sc-sheet-actions">'
          +'<button type="button" class="sc-paper-btn outline" data-pp="hm-on-rand">🎲 Random Word</button>'
          +'<button type="button" class="sc-paper-btn crimson" data-pp="hm-on-lock-word">🔒 Lock &amp; Start Round</button>'
          +'</div>'
        ));
      }else{
        ppMount(scClipboardWrap(
          '<div class="sc-roll-stage">'
          +'<div class="sc-round-kicker">ROUND '+rnd+' OF '+totalR+'</div>'
          +'<div style="font-size:48px">✍️</div>'
          +'<h2 style="font-family:Georgia,serif;color:#14284b;margin:0">'+scEsc(hmOnName(st.setterUid))+' is picking a word…</h2>'
          +'<p style="font-size:13px;color:#475569;margin:0">Get your ink ready — guessing starts as soon as they lock it in!</p>'
          +'</div>'
        ));
      }
      return;
    }

    if(phase==="finished"){
      const ranked=ids.map(id=>({id,name:hmOnName(id),pts:+scores[id]||0})).sort((a,b)=>b.pts-a.pts);
      ppMount(scClipboardWrap(
        '<div style="text-align:center;padding:6px 0 12px"><div style="font-size:44px">🏆</div>'
        +'<div class="sc-round-kicker">HANGMAN FINAL STANDINGS</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:25px;color:#14284b;margin:4px 0">'+scEsc(ranked[0]?.name||"Winner")+' Wins!</h2>'
        +(st.secretWord?'<p style="font-size:13px;color:#475569;margin:4px 0 0">Last word: <b>'+scEsc(st.secretWord)+'</b></p>':'')+'</div>'
        +ranked.map((r,i)=>'<div class="sc-score-row '+(i===0?'top1':'')+'"><b style="color:#b8382e;min-width:24px">#'+(i+1)+'</b><b style="color:#14284b">'+scEsc(r.name)+(r.id===H.uid?' (You)':'')+'</b><span class="sc-score-pts">'+r.pts+' pts</span></div>').join("")
        +'<div class="sc-sheet-actions">'
        +(hmHost?'<button type="button" class="sc-paper-btn emerald" data-pp="hm-on-start">Play Again</button><button type="button" class="sc-paper-btn outline" data-pp="hm-on-tolobby">Lobby</button>':'<span style="font-size:13px;color:#475569;margin:auto">Waiting for host…</span>')
        +'</div>'
      ));
      return;
    }

    const wrong=Array.isArray(st.wrong)?st.wrong:[];
    const guessed=Array.isArray(st.guessed)?st.guessed:[];
    const maxWrong=+st.maxWrong||6;
    const left=Math.max(0,maxWrong-wrong.length);
    const lCls="hm-lives-pill"+(left<=1?" danger":left<=2?" warn":"");
    const myTurn=phase==="playing"&&st.turnUid===H.uid&&!isSetter;
    const over=phase==="roundover";
    const turnBanner=isSetter
      ?('<div class="hm-turn-strip setter"><span>✍️ You set this word'+(hmOnMySecret?.word?' ('+scEsc(hmOnMySecret.word)+')':'')+'</span><span>'+scEsc(hmOnName(st.turnUid))+' guessing</span></div>')
      :(myTurn
        ?'<div class="hm-turn-strip mine"><span>🎯 YOUR TURN TO GUESS!</span><span>Round '+rnd+'/'+totalR+'</span></div>'
        :'<div class="hm-turn-strip"><span>⏳ '+scEsc(hmOnName(st.turnUid))+' is guessing…</span><span>Round '+rnd+'/'+totalR+'</span></div>');
    const hintBox=st.hint?(
      st.hintShown
        ?'<div class="hm-sticky"><small>📌 HINT</small>'+scEsc(st.hint)+'</div>'
        :(!over&&!isSetter?'<button type="button" class="sc-paper-btn outline" style="min-height:36px;padding:6px 10px;font-size:12px" data-pp="hm-on-hint">💡 Reveal Hint</button>':'')
    ):'';

    const scoreStrip='<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-top:8px">'
      +ids.map(id=>'<span class="sc-done-pill" style="padding:3px 8px;border-radius:99px;background:'+(id===st.turnUid?'#fef3c7':'rgba(29,53,87,.08)')+';border:1px solid rgba(29,53,87,.18)">'+scEsc(hmOnName(id))+': <b>'+(+scores[id]||0)+'</b></span>').join("")
      +'</div>';

    const bottomHtml=over?(
      '<div class="hm-result-stamp'+(st.status==="lost"?' lost':'')+'">'
      +'<b>'+(st.status==="won"?'🎉 Word Rescued!':'💀 Hung on the Gallows!')+'</b>'
      +'<small>'+scEsc(st.lastEvent||("Word: "+st.secretWord))+'</small></div>'
      +'<div class="sc-sheet-actions">'
      +(hmHost?'<button type="button" class="sc-paper-btn emerald" data-pp="hm-on-next">✍️ Next Round ('+(rnd+1)+'/'+totalR+') →</button>':'<span style="font-size:13px;color:#475569;margin:auto">Waiting for '+scEsc(hmOnName(hmMeta.hostUid))+' to start next round…</span>')
      +'</div>'
    ):(
      hmKeyboardHtml(guessed,wrong,myTurn,"hm-on-key")
      +(myTurn?(hmSolveOpen
        ?'<div class="hm-solve-row"><input id="hm-on-solve-inp" maxlength="26" autocomplete="off" value="'+scEsc(hmOnSolveText)+'" placeholder="Guess full word…"><button type="button" class="sc-paper-btn crimson" style="flex:none;min-width:86px" data-pp="hm-on-solve-go">Solve +3</button><button type="button" class="sc-paper-btn outline" style="flex:none;min-width:44px;padding:0 10px" data-pp="hm-solve-tog">✕</button></div>'
        :'<div class="sc-sheet-actions" style="margin-top:8px;padding-top:8px"><button type="button" class="sc-paper-btn outline" data-pp="hm-solve-tog">⚡ Attempt Full Word (+3 pts)</button></div>'):'')
    );

    ppMount(scClipboardWrap(
      '<div class="hm-top-bar"><span class="hm-cat-stamp">'+scEsc(st.cat||"✍️ Word")+'</span><span class="'+lCls+'">❤️ '+left+'/'+maxWrong+'</span></div>'
      +turnBanner
      +(st.lastEvent&&!over?'<div style="text-align:center;font-size:12.5px;font-weight:800;color:#334155;margin:0 0 8px">'+scEsc(st.lastEvent)+'</div>':'')
      +'<div class="hm-stage-grid">'
        +'<div class="hm-gallows-box">'+hmGallowsSvg(wrong.length,maxWrong,st.status)+'</div>'
        +'<div class="hm-side-info">'
          +hintBox
          +'<div class="hm-wrong-box"><small>Crossed Out ('+wrong.length+'/'+maxWrong+')</small><div class="hm-wrong-letters">'
          +(wrong.length?wrong.map(l=>'<span class="hm-wrong-ltr">'+scEsc(l)+'</span>').join(""):'<span style="font-size:12px;color:#94a3b8;font-style:italic">None yet</span>')
          +'</div></div>'
        +'</div>'
      +'</div>'
      +hmWordTilesHtml(st.mask||[],over?(st.secretWord||""):"",st.lastLetter||"")
      +bottomHtml
      +scoreStrip
    ));
    return;
  }
}

async function hmHandleBack(){
  if(ppScreen==="hm-off-setup"||ppScreen==="hm-on-start"){ppScreen="hm-start";ppRender();return}
  if(ppScreen==="hm-on-create"||ppScreen==="hm-on-join"){ppScreen="hm-on-start";ppRender();return}
  if(ppScreen==="hm-off-game"){
    if(hmOff&&hmOff.phase!=="over"&&!(await CHIF.ui.confirm("Leave this Hangman match and return to setup?")))return;
    hmOff=null;ppScreen="hm-off-setup";ppRender();return;
  }
  if(hmRoom){
    if(!(await CHIF.ui.confirm(hmHost?"Close this Hangman room for everyone?":"Leave this Hangman room?")))return;
    await hmOnLeave();return;
  }
  ppMain();
}

async function hmHandleClick(a,btn){
  if(a==="hm-go-off"){ppScreen="hm-off-setup";ppRender();return}
  if(a==="hm-go-on"){ppScreen="hm-on-start";ppRender();return}
  if(a==="hm-off-mode"){hmOffSetupMode=btn.dataset.v==="pass"?"pass":"solo";ppRender();return}
  if(a==="hm-cfg-pack"){hmCfg.packId=btn.dataset.v||"mix";hmSaveCfg();ppRender();return}
  if(a==="hm-cfg-lives"){hmCfg.maxWrong=[5,6,7,8].includes(+btn.dataset.v)?+btn.dataset.v:6;hmSaveCfg();ppRender();return}
  if(a==="hm-add-pl"){if(hmOffPlayers.length<8){hmOffPlayers.push("Player "+(hmOffPlayers.length+1));ppRender()}return}
  if(a==="hm-del-pl"){const i=+btn.dataset.i;if(hmOffPlayers.length>2&&i>=0){hmOffPlayers.splice(i,1);ppRender()}return}
  if(a==="hm-pass-rounds"){hmOffRounds=[1,2,3].includes(+btn.dataset.v)?+btn.dataset.v:1;ppRender();return}
  if(a==="hm-off-start"){if(hmOffSetupMode==="pass")hmOffStartPass();else hmOffStartSolo();return}
  if(a==="hm-pass-rand"){
    if(!hmOff)return;
    const pick=hmPickRandomWord(hmCfg.packId,hmOff.usedWords);
    hmOff.draftWord=pick.word;hmOff.draftHint=pick.hint;hmOff.cat=pick.cat;
    if(window.CHIF_SFX)window.CHIF_SFX.play("diceLand");
    ppRender();return;
  }
  if(a==="hm-pass-lock"){
    if(!hmOff)return;
    const wEl=document.getElementById("hm-pass-word"),hEl=document.getElementById("hm-pass-hint");
    const w=hmCleanWord(wEl?wEl.value:hmOff.draftWord);
    if(w.replace(/[^A-Z]/g,"").length<2){ppErr="Enter a word with at least 2 letters.";ppRender();return}
    hmOff.word=w;hmOff.hint=(hEl?hEl.value:hmOff.draftHint||"").trim().slice(0,70);
    hmOff.usedWords.push(w);hmOff.guessed=[];hmOff.wrong=[];hmOff.lastLetter="";hmOff.hintShown=false;
    hmOff.phase="playing";hmOff.status="";
    if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn");
    ppRender();return;
  }
  if(a==="hm-pass-next"){
    if(!hmOff)return;
    if(hmOff.round>=hmOff.totalRounds){hmOff.phase="over";if(window.CHIF_SFX)window.CHIF_SFX.play("win");ppRender();return}
    hmOff.round++;hmOff.setterIdx=(hmOff.setterIdx+1)%hmOff.players.length;
    hmOff.draftWord="";hmOff.draftHint="";hmOff.cat="✍️ Custom Word";hmOff.phase="set-word";
    ppRender();return;
  }
  if(a==="hm-off-next"){hmOffNextSolo();return}
  if(a==="hm-off-hint"){if(hmOff){hmOff.hintShown=true;if(window.CHIF_SFX)window.CHIF_SFX.play("reveal");ppRender()}return}
  if(a==="hm-key"){hmOffGuessLetter(btn.dataset.v);return}
  if(a==="hm-solve-tog"){hmSolveOpen=!hmSolveOpen;hmOnSolveText="";ppRender();return}
  if(a==="hm-off-solve-go"){
    const el=document.getElementById("hm-solve-inp");
    hmOffSolveAttempt(el?el.value:"");return;
  }

  // Online Hangman clicks
  if(a==="hm-on-hostform"){H.resetInlineProfile();ppScreen="hm-on-create";ppRender();return}
  if(a==="hm-on-joinform"){H.resetInlineProfile();hmJoinCode="";ppScreen="hm-on-join";ppRender();return}
  if(a==="hm-on-make"){await hmOnCreate();return}
  if(a==="hm-on-join"){await hmOnJoin();return}
  if(a==="hm-on-leave"){await hmOnLeave();return}
  if(a==="hm-on-set"){
    if(!hmHost||!hmRoom)return;
    const k=btn.dataset.k,v=btn.dataset.v;
    if(k==="mode")await update(hmR("meta"),{mode:v==="auto"?"auto":"setter"});
    else if(k==="packId")await update(hmR("meta"),{packId:v||"mix"});
    else if(k==="maxWrong"||k==="totalRounds")await update(hmR("meta"),{[k]:+v});
    return;
  }
  if(a==="hm-on-start"){await hmHostStartRound(true);return}
  if(a==="hm-on-next"){await hmHostStartRound(false);return}
  if(a==="hm-on-tolobby"){if(hmHost&&hmRoom)await update(hmR("scState"),{phase:"waiting"});return}
  if(a==="hm-on-rand"){
    const pick=hmPickRandomWord(hmMeta.packId||"mix",hmOnState.usedWords||[]);
    hmOnCustomWord=pick.word;hmOnCustomHint=pick.hint;
    if(window.CHIF_SFX)window.CHIF_SFX.play("diceLand");
    ppRender();return;
  }
  if(a==="hm-on-lock-word"){
    const wEl=document.getElementById("hm-on-word"),hEl=document.getElementById("hm-on-hint");
    await hmOnSubmitSecretWord(wEl?wEl.value:hmOnCustomWord,hEl?hEl.value:hmOnCustomHint,"✍️ Custom Word");
    if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn");
    return;
  }
  if(a==="hm-on-key"){await hmOnSendAction({type:"hm-guess",letter:btn.dataset.v});return}
  if(a==="hm-on-hint"){await hmOnSendAction({type:"hm-hint"});return}
  if(a==="hm-on-solve-go"){
    const el=document.getElementById("hm-on-solve-inp");
    const txt=(el?el.value:hmOnSolveText||"").trim();
    if(!txt)return;
    hmSolveOpen=false;hmOnSolveText="";
    await hmOnSendAction({type:"hm-solve",guess:txt});
    return;
  }
}

// ============================================================================
// WARSHIPS (SEA BATTLE — BLUE GRAPH-PAPER NOTEBOOK, OFFLINE & ONLINE)
// ============================================================================
const WS_CFG_KEY="chif_ws_cfg_v1";
const WS_COLS="ABCDEFGHIJ";
function wsFleetDef(size){
  return size===8?[
    {id:"bship",name:"Battleship",size:4},
    {id:"cruiser",name:"Cruiser",size:3},
    {id:"sub",name:"Submarine",size:3},
    {id:"dest",name:"Destroyer",size:2},
    {id:"patrol",name:"Patrol",size:2}
  ]:[
    {id:"carrier",name:"Carrier",size:5},
    {id:"bship",name:"Battleship",size:4},
    {id:"cruiser",name:"Cruiser",size:3},
    {id:"sub",name:"Submarine",size:3},
    {id:"dest",name:"Destroyer",size:2}
  ];
}
let wsCfg=(()=>{
  try{
    const s=JSON.parse(localStorage.getItem(WS_CFG_KEY)||"null");
    if(s&&typeof s==="object")return {
      gridSize:+s.gridSize===8?8:10,
      streakShot:s.streakShot!==false,
      aiDiff:["easy","med","hard"].includes(s.aiDiff)?s.aiDiff:"med",
      wins:+s.wins||0
    };
  }catch(_){}
  return {gridSize:10,streakShot:true,aiDiff:"med",wins:0};
})();
function wsSaveCfg(){try{localStorage.setItem(WS_CFG_KEY,JSON.stringify(wsCfg))}catch(_){}}

let wsOff=null,wsOffMode="ai",wsOffNames=["Admiral 1","Admiral 2"],wsAiTimer=null;
let wsRoom="",wsHost=false,wsSyncErr=false,wsJoinCode="",wsBusy=false;
let wsMeta={},wsOnPlayers={},wsOnState={},wsUn=[],wsLastSeq=0;
let wsMyShips=[],wsSelShipId="",wsOrient="H",wsViewTab="radar",wsMyReadySent=false;

function wsR(p){return ref(db,"rooms/"+wsRoom+"/"+p)}
function wsOnIds(){return Object.keys(wsOnPlayers||{}).sort()}
function wsOnName(id){return wsOnPlayers[id]?.name||"Admiral"}
function wsStopAi(){if(wsAiTimer){clearTimeout(wsAiTimer);wsAiTimer=null}}
function wsStopOnline(){wsUn.forEach(u=>{try{u()}catch(_){}});wsUn=[]}
function wsStopAll(){
  wsStopAi();wsStopOnline();
  wsRoom="";wsHost=false;wsSyncErr=false;wsMeta={};wsOnPlayers={};wsOnState={};wsLastSeq=0;
  wsOff=null;wsMyShips=[];wsSelShipId="";wsOrient="H";wsViewTab="radar";wsMyReadySent=false;
}
function wsOpenGame(){
  scStopOffTimers();scStopOnline();hmStopAll();wsStopAll();
  ppErr="";scCustomOpen=false;scHowOpen=false;ppScreen="ws-start";ppRender();
}

function wsBuildCells(x,y,size,orient){
  const out=[];
  for(let i=0;i<size;i++)out.push({x:orient==="H"?x+i:x,y:orient==="V"?y+i:y});
  return out;
}
function wsCanPlace(ships,gridSize,shipId,x,y,size,orient){
  const cells=wsBuildCells(x,y,size,orient);
  const occ=new Set();
  (ships||[]).forEach(s=>{if(s.id!==shipId)(s.cells||[]).forEach(c=>occ.add(c.x+"_"+c.y))});
  return cells.every(c=>c.x>=0&&c.x<gridSize&&c.y>=0&&c.y<gridSize&&!occ.has(c.x+"_"+c.y));
}
function wsRandomFleet(gridSize){
  const defs=wsFleetDef(gridSize);
  for(let attempt=0;attempt<40;attempt++){
    const placed=[];
    let ok=true;
    for(const d of defs){
      let fit=false;
      for(let t=0;t<120;t++){
        const orient=Math.random()<0.5?"H":"V";
        const x=Math.random()*gridSize|0,y=Math.random()*gridSize|0;
        if(wsCanPlace(placed,gridSize,d.id,x,y,d.size,orient)){
          placed.push({id:d.id,name:d.name,size:d.size,orient,cells:wsBuildCells(x,y,d.size,orient)});
          fit=true;break;
        }
      }
      if(!fit){ok=false;break}
    }
    if(ok)return placed;
  }
  return [];
}
function wsCoordStr(x,y){return WS_COLS[x]+(y+1)}

function wsShipCellMeta(ships){
  const map={};
  (ships||[]).forEach(s=>{
    const cells=s.cells||[];
    cells.forEach((c,idx)=>{
      let endCls="";
      if(cells.length>1){
        if(s.orient==="H"){if(idx===0)endCls="ship-h-start";else if(idx===cells.length-1)endCls="ship-h-end"}
        else{if(idx===0)endCls="ship-v-start";else if(idx===cells.length-1)endCls="ship-v-end"}
      }
      map[c.x+"_"+c.y]={ship:s,endCls};
    });
  });
  return map;
}

function wsGridHtml(opts){
  const N=opts.gridSize||10;
  const shipMap=wsShipCellMeta(opts.ships||[]);
  const shots=opts.shots||{};
  const sunkSet=new Set();
  (opts.sunkShips||[]).forEach(s=>(s.cells||[]).forEach(c=>sunkSet.add(c.x+"_"+c.y)));
  const colsHdr=Array.from({length:N},(_,i)=>'<span>'+WS_COLS[i]+'</span>').join("");
  const rowsHdr=Array.from({length:N},(_,i)=>'<span>'+(i+1)+'</span>').join("");
  let cellsHtml="";
  for(let y=0;y<N;y++){
    for(let x=0;x<N;x++){
      const k=x+"_"+y;
      const sm=shipMap[k];
      const sh=shots[k]||"";
      const isSunk=sunkSet.has(k);
      const cls=["ws-cell"];
      if(opts.isRadar)cls.push("radar");
      if(sm&&(opts.showShips||isSunk)){
        cls.push("has-ship");
        if(sm.endCls)cls.push(sm.endCls);
        if(opts.selShipId&&sm.ship.id===opts.selShipId)cls.push("ship-sel");
      }
      if(isSunk)cls.push("shot-S");
      else if(sh==="H")cls.push("shot-H");
      else if(sh==="M")cls.push("shot-M");
      if(opts.lastShot===k)cls.push("last-shot");
      let clickable=false;
      if(opts.mode==="place"){cls.push("can-place");clickable=true}
      else if(opts.mode==="fire"&&!sh){cls.push("can-fire");clickable=true}
      const act=opts.action||"";
      cellsHtml+='<button type="button" class="'+cls.join(" ")+'" '
        +(clickable&&act?'data-pp="'+act+'" data-x="'+x+'" data-y="'+y+'"':'disabled')
        +(opts.mode==="place"?' data-ws-hover="'+x+'_'+y+'"':'')
        +' aria-label="'+wsCoordStr(x,y)+'"></button>';
    }
  }
  return '<div class="ws-grid-frame" style="--n:'+N+'">'
    +'<div class="ws-cols-hdr">'+colsHdr+'</div>'
    +'<div class="ws-rows-hdr">'+rowsHdr+'</div>'
    +'<div class="ws-grid" data-ws-grid="'+(opts.mode||"view")+'">'+cellsHtml+'</div>'
    +'</div>';
}

function wsFleetStatusHtml(gridSize,sunkShips,label){
  const sunkIds=new Set((sunkShips||[]).map(s=>s.id));
  const defs=wsFleetDef(gridSize);
  return '<div class="ws-fleet-status"><span style="width:100%;text-align:center;font-size:10px;font-weight:950;letter-spacing:1.1px;text-transform:uppercase;color:#1d4e7d">'+scEsc(label)+' ('+(defs.length-sunkIds.size)+'/'+defs.length+' afloat)</span>'
    +defs.map(d=>'<span class="ws-fbadge '+(sunkIds.has(d.id)?'sunk':'')+'">'+scEsc(d.name)+' · '+d.size+'</span>').join("")
    +'</div>';
}

function wsPlacePanelHtml(ships,gridSize,selId,orient,opts={}){
  const defs=wsFleetDef(gridSize);
  const placedMap={};
  (ships||[]).forEach(s=>placedMap[s.id]=s);
  const activeDef=defs.find(d=>d.id===selId)||defs.find(d=>!placedMap[d.id])||defs[0];
  const allPlaced=defs.every(d=>Boolean(placedMap[d.id]));
  const dockHtml='<div class="ws-dock">'+defs.map(d=>{
    const isP=Boolean(placedMap[d.id]);
    const isS=activeDef&&activeDef.id===d.id;
    return '<button type="button" class="ws-ship-pill'+(isS?' sel':'')+(isP?' placed':'')+'" data-pp="ws-pick-ship" data-v="'+d.id+'">'
      +'<span>'+(isP?'✓ ':'')+scEsc(d.name)+'</span>'
      +'<span class="ws-pips">'+'<i></i>'.repeat(d.size)+'</span></button>';
  }).join("")+'</div>';
  return '<div class="ws-hud-top">'
    +'<span class="ws-turn-badge">⚓ '+scEsc(opts.heading||"Deploy Fleet")+'</span>'
    +'<span class="ws-stat-chip">'+(ships||[]).length+'/'+defs.length+' placed · '+(orient==="H"?'Horizontal →':'Vertical ↓')+'</span>'
    +'</div>'
    +'<p style="font-size:12px;font-weight:750;color:#274c70;text-align:center;margin:0 0 8px">'
    +(allPlaced?'All ships deployed! Tap any ship to move it, or lock in your fleet.':'Tap the graph grid to place your <b>'+scEsc(activeDef.name)+' ('+activeDef.size+')</b> — tap an existing ship to pick it up.')
    +'</p>'
    +wsGridHtml({gridSize,ships,showShips:true,mode:"place",action:"ws-place-cell",selShipId:activeDef?.id||""})
    +dockHtml
    +'<div class="sc-sheet-actions" style="margin-top:8px;padding-top:10px">'
    +'<button type="button" class="sc-paper-btn outline" style="min-width:92px" data-pp="ws-rot">↻ Rotate ('+(orient==="H"?'Horiz':'Vert')+')</button>'
    +'<button type="button" class="sc-paper-btn outline" style="min-width:92px" data-pp="ws-rand">🎲 Random</button>'
    +'<button type="button" class="sc-paper-btn outline" style="flex:0 0 auto;min-width:68px" data-pp="ws-clear">🗑</button>'
    +'</div>'
    +'<div class="sc-sheet-actions" style="margin-top:6px;padding-top:0;border-top:0">'
    +'<button type="button" class="sc-paper-btn emerald" data-pp="'+(opts.confirmAct||"ws-confirm-place")+'" '+(allPlaced?'':'disabled')+'>'+(opts.confirmLabel||"⚓ Lock Fleet &amp; Battle")+'</button>'
    +'</div>';
}

// ---------- OFFLINE WARSHIPS (SMART AI + PASS & PLAY) ----------
function wsOffStart(){
  wsStopAi();
  const N=wsCfg.gridSize;
  const defs=wsFleetDef(N);
  wsOff={
    mode:wsOffMode,gridSize:N,streakShot:wsCfg.streakShot,aiDiff:wsCfg.aiDiff,
    names:wsOffMode==="ai"?[(H.savedProfile?.name||"You"),"Admiral AI ("+wsCfg.aiDiff.toUpperCase()+")"]:[wsOffNames[0]||"Admiral 1",wsOffNames[1]||"Admiral 2"],
    phase:"place-0",
    ships:[[],[]],
    shots:[{},{}], // shots[0] = shots fired BY player 0 ON player 1's board
    sunk:[[],[]],  // sunk[0] = player 1's ships sunk BY player 0
    turn:0,viewTab:"radar",
    lastShot:["",""],lastEvent:"Deploy your fleet on the blue graph paper!",lastTone:"",
    winner:-1,selShipId:defs[0].id,orient:"H",
    aiHits:[]
  };
  ppScreen="ws-off-game";ppRender();
}

function wsApplyShot(attackerShips,defenderShips,shotsMap,sunkList,x,y){
  const k=x+"_"+y;
  if(shotsMap[k])return null;
  let hitShip=null;
  for(const s of defenderShips){
    if((s.cells||[]).some(c=>c.x===x&&c.y===y)){hitShip=s;break}
  }
  if(!hitShip){
    shotsMap[k]="M";
    return {hit:false,sunk:null,allSunk:false,k};
  }
  shotsMap[k]="H";
  const nowSunk=(hitShip.cells||[]).every(c=>shotsMap[c.x+"_"+c.y]==="H");
  let sunkObj=null;
  if(nowSunk&&!sunkList.some(s=>s.id===hitShip.id)){
    sunkObj={id:hitShip.id,name:hitShip.name,size:hitShip.size,orient:hitShip.orient,cells:hitShip.cells};
    sunkList.push(sunkObj);
  }
  const allSunk=sunkList.length>=defenderShips.length;
  return {hit:true,sunk:sunkObj,allSunk,k};
}

function wsAiPickShot(){
  const N=wsOff.gridSize,shots=wsOff.shots[1],diff=wsOff.aiDiff;
  const unshot=(x,y)=>x>=0&&x<N&&y>=0&&y<N&&!shots[x+"_"+y];
  // Active unsunk hits for Hunt & Target
  const sunkSet=new Set();
  wsOff.sunk[1].forEach(s=>(s.cells||[]).forEach(c=>sunkSet.add(c.x+"_"+c.y)));
  const activeHits=[];
  Object.keys(shots).forEach(k=>{
    if(shots[k]==="H"&&!sunkSet.has(k)){
      const [x,y]=k.split("_").map(Number);
      activeHits.push({x,y});
    }
  });

  if(diff!=="easy"&&activeHits.length){
    // If 2+ hits align horizontally or vertically, fire along that exact axis first!
    if(activeHits.length>=2){
      const sameY=activeHits.every(h=>h.y===activeHits[0].y);
      const sameX=activeHits.every(h=>h.x===activeHits[0].x);
      if(sameY){
        const ys=activeHits[0].y,xs=activeHits.map(h=>h.x).sort((a,b)=>a-b);
        const ends=[{x:xs[0]-1,y:ys},{x:xs[xs.length-1]+1,y:ys}].filter(c=>unshot(c.x,c.y));
        if(ends.length)return ends[Math.random()*ends.length|0];
      }
      if(sameX){
        const xs=activeHits[0].x,ys=activeHits.map(h=>h.y).sort((a,b)=>a-b);
        const ends=[{x:xs,y:ys[0]-1},{x:xs,y:ys[ys.length-1]+1}].filter(c=>unshot(c.x,c.y));
        if(ends.length)return ends[Math.random()*ends.length|0];
      }
    }
    const nbrs=[];
    activeHits.forEach(h=>{
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{
        if(unshot(h.x+dx,h.y+dy))nbrs.push({x:h.x+dx,y:h.y+dy});
      });
    });
    if(nbrs.length)return nbrs[Math.random()*nbrs.length|0];
  }

  // Hunt phase: Hard uses checkerboard parity + smallest remaining ship fit!
  const allAvail=[];
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(unshot(x,y))allAvail.push({x,y});
  if(diff==="hard"){
    const sunkIds=new Set(wsOff.sunk[1].map(s=>s.id));
    const minShip=Math.min(...wsFleetDef(N).filter(d=>!sunkIds.has(d.id)).map(d=>d.size));
    const good=allAvail.filter(c=>{
      if((c.x+c.y)%2!==0)return false;
      let hLen=1,vLen=1;
      for(let i=1;unshot(c.x+i,c.y);i++)hLen++;
      for(let i=1;unshot(c.x-i,c.y);i++)hLen++;
      for(let i=1;unshot(c.x,c.y+i);i++)vLen++;
      for(let i=1;unshot(c.x,c.y-i);i++)vLen++;
      return hLen>=minShip||vLen>=minShip;
    });
    if(good.length)return good[Math.random()*good.length|0];
  }
  return allAvail[Math.random()*allAvail.length|0];
}

function wsOffFire(x,y){
  if(!wsOff||wsOff.phase!=="playing")return;
  const att=wsOff.turn,def=1-att;
  if(wsOff.mode==="ai"&&att===1)return;
  const res=wsApplyShot(wsOff.ships[att],wsOff.ships[def],wsOff.shots[att],wsOff.sunk[att],x,y);
  if(!res)return;
  wsOff.lastShot[att]=res.k;
  const coord=wsCoordStr(x,y);
  if(res.hit){
    if(res.sunk){
      wsOff.lastEvent="☠ SUNK! "+wsOff.names[att]+" destroyed "+wsOff.names[def]+"'s "+res.sunk.name+" at "+coord+"!";
      wsOff.lastTone="sunk";
      if(window.CHIF_SFX)window.CHIF_SFX.play("wsSunk");
    }else{
      wsOff.lastEvent="💥 DIRECT HIT at "+coord+"!"+(wsOff.streakShot?" Fire again!":"");
      wsOff.lastTone="hit";
      if(window.CHIF_SFX)window.CHIF_SFX.play("wsHit");
    }
    if(res.allSunk){
      wsOff.phase="over";wsOff.winner=att;
      if(wsOff.mode==="ai"&&att===0){wsCfg.wins++;wsSaveCfg()}
      if(window.CHIF_SFX)window.CHIF_SFX.play(wsOff.mode==="ai"&&att===1?"lose":"win");
      ppRender();return;
    }
    if(!wsOff.streakShot){
      wsOff.turn=def;
      if(wsOff.mode==="pass"){wsOff.phase="handoff";ppRender();return}
      if(wsOff.mode==="ai"){wsOff.viewTab="fleet";ppRender();wsScheduleAiTurn();return}
    }
    ppRender();
  }else{
    wsOff.lastEvent="🌊 Splash! "+wsOff.names[att]+" missed at "+coord+".";
    wsOff.lastTone="miss";
    if(window.CHIF_SFX)window.CHIF_SFX.play("wsSplash");
    wsOff.turn=def;
    if(wsOff.mode==="pass"){wsOff.phase="handoff";ppRender();return}
    if(wsOff.mode==="ai"){wsOff.viewTab="fleet";ppRender();wsScheduleAiTurn();return}
    ppRender();
  }
}

function wsScheduleAiTurn(){
  wsStopAi();
  wsAiTimer=setTimeout(()=>{
    if(!wsOff||wsOff.phase!=="playing"||wsOff.turn!==1)return;
    const target=wsAiPickShot();
    if(!target)return;
    const res=wsApplyShot(wsOff.ships[1],wsOff.ships[0],wsOff.shots[1],wsOff.sunk[1],target.x,target.y);
    if(!res)return;
    wsOff.lastShot[1]=res.k;
    const coord=wsCoordStr(target.x,target.y);
    if(res.hit){
      if(res.sunk){
        wsOff.lastEvent="☠ Admiral AI sunk your "+res.sunk.name+" at "+coord+"!";
        wsOff.lastTone="sunk";
        if(window.CHIF_SFX)window.CHIF_SFX.play("wsSunk");
      }else{
        wsOff.lastEvent="💥 Admiral AI hit your hull at "+coord+"!";
        wsOff.lastTone="hit";
        if(window.CHIF_SFX)window.CHIF_SFX.play("wsHit");
      }
      if(res.allSunk){
        wsOff.phase="over";wsOff.winner=1;
        if(window.CHIF_SFX)window.CHIF_SFX.play("lose");
        ppRender();return;
      }
      if(wsOff.streakShot){ppRender();wsScheduleAiTurn();return}
      wsOff.turn=0;wsOff.viewTab="radar";ppRender();
    }else{
      wsOff.lastEvent="🌊 Admiral AI missed at "+coord+" — your turn to fire!";
      wsOff.lastTone="miss";
      if(window.CHIF_SFX)window.CHIF_SFX.play("wsSplash");
      wsOff.turn=0;
      ppRender();
      setTimeout(()=>{if(wsOff&&wsOff.phase==="playing"&&wsOff.turn===0){wsOff.viewTab="radar";ppRender()}},620);
    }
  },680);
}

// ---------- ONLINE WARSHIPS (2-PLAYER LIVE SEA BATTLE) ----------
async function wsOnCreate(){
  if(wsBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  wsBusy=true;ppRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const meta={
      hostUid:H.uid,gameType:"warships",
      gridSize:wsCfg.gridSize===8?8:10,
      streakShot:wsCfg.streakShot!==false
    };
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/scState"),{hostUid:H.uid,phase:"waiting",round:0,actionSeq:0});
    wsHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("warships",code,true,p);
    await wsOnSync(code,true);
  }finally{wsBusy=false;if(ppScreen==="ws-on-create")ppRender();}
}
async function wsOnJoin(){
  if(wsBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  wsBusy=true;ppRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("ws-code")?.value||wsJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="warships")throw Error("That Warships room was not found.");
    wsRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{
      [st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/scState")),get(ref(db,"rooms/"+code+"/players"))]);
    }catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));wsRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));wsRoom="";throw Error("That room has closed.")}
    const curIds=Object.keys(plSnap.val()||{});
    if(curIds.length>2&&!curIds.slice(0,2).includes(H.uid)){
      await remove(ref(db,"rooms/"+code+"/players/"+H.uid));wsRoom="";throw Error("That Warships battle already has 2 Admirals!");
    }
    wsHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("warships",code,false,p);
    await wsOnSync(code,false);
  }finally{wsBusy=false;if(ppScreen==="ws-on-join")ppRender();}
}
async function wsOnLeave(){
  const wasHost=wsHost,rCode=wsRoom;
  clearSession();stopPresence();wsStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/scState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  ppMain();
}

async function wsOnSync(code,isHost){
  wsStopOnline();
  wsRoom=code;wsHost=isHost;wsSyncErr=false;ppErr="";wsLastSeq=0;
  wsMyShips=[];wsSelShipId="";wsOrient="H";wsViewTab="radar";wsMyReadySent=false;
  ppScreen="ws-on-lobby";

  wsUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="warships"){ppMain();return}
    wsMeta=s.val()||{};
    if(ppScreen==="ws-on-lobby")queueDraw("pp",ppRender);
  },e=>{ppErr="Room error: "+e.message;wsSyncErr=true;queueDraw("pp",ppRender)}));

  wsUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    wsOnPlayers=chifActivePlayersMap(s.val());
    if(ppScreen==="ws-on-lobby"||ppScreen==="ws-on-game")queueDraw("pp",ppRender);
  }));

  wsUn.push(onValue(ref(db,"rooms/"+code+"/scState"),async s=>{
    const prev=wsOnState||{};
    const st=s.val()||{};
    wsOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();wsStopAll();
      ppScreen="ws-on-start";ppErr="The host closed the Warships room.";ppRender();return;
    }
    if(st.phase==="waiting"){ppScreen="ws-on-lobby";queueDraw("pp",ppRender);return}
    ppScreen="ws-on-game";
    const rnd=+st.round||1;
    // Reset local fleet builder on a new placing round, or restore from own scAnswers on refresh
    if(st.phase==="placing"&&prev.round!==st.round){
      wsMyShips=[];wsMyReadySent=false;wsOrient="H";
      const defs=wsFleetDef(+st.gridSize||10);
      wsSelShipId=defs[0].id;
      try{
        const own=await get(wsR("scAnswers/"+rnd+"/"+H.uid));
        if(own.exists()&&Array.isArray(own.val()?.ships)){
          wsMyShips=own.val().ships;wsMyReadySent=Boolean(own.val().ready);
        }
      }catch(_){}
    }else if((st.phase==="playing"||st.phase==="finished")&&!wsMyShips.length){
      try{
        const own=await get(wsR("scAnswers/"+rnd+"/"+H.uid));
        if(own.exists()&&Array.isArray(own.val()?.ships))wsMyShips=own.val().ships;
      }catch(_){}
    }
    // Auto-switch view tab smoothly + play naval SFX on new shots
    if(st.phase==="playing"&&prev.phase!=="playing"){
      wsViewTab=st.turnUid===H.uid?"radar":"fleet";
      window.CHIF_SFX?.play("lockIn");
    }else if(st.lastEventTs&&st.lastEventTs!==prev.lastEventTs){
      if(st.phase==="finished"){
        window.CHIF_SFX?.play(st.winnerUid===H.uid?"win":"lose");
        if(typeof chifAwardMatchCoins==="function"&&st.winnerUid)chifAwardMatchCoins("ws_"+code+"_"+(st.round||1),[st.winnerUid],Math.max(2,Object.keys(wsOnPlayers||{}).length),"Warships");
      }else if(st.lastTone==="sunk")window.CHIF_SFX?.play("wsSunk");
      else if(st.lastTone==="hit")window.CHIF_SFX?.play("wsHit");
      else if(st.lastTone==="miss")window.CHIF_SFX?.play("wsSplash");
      if(st.phase==="playing"&&st.turnUid===H.uid&&prev.turnUid&&prev.turnUid!==H.uid){
        setTimeout(()=>{if(wsRoom&&wsOnState.phase==="playing"&&wsOnState.turnUid===H.uid){wsViewTab="radar";ppRender()}},520);
      }
    }
    queueDraw("pp",ppRender);
  }));

  wsUn.push(onValue(ref(db,"rooms/"+code+"/scVotes"),s=>{
    const v=s.val()||{};
    if(!wsRoom)return;
    chifFailoverRun("ws:"+code,v.action?.byUid===H.uid,wsHost,async()=>{
      if(wsOnState.phase==="placing")await wsHostCheckBothReady(v);
      if(v.action)await wsHostProcessShot(v.action);
    });
  }));
  ppRender();
}

async function wsHostStartPlacing(isFresh){
  if(!wsHost||!wsRoom)return;
  const ids=wsOnIds();
  if(ids.length<2)throw Error("Need 2 Admirals in the room to start Warships!");
  const trT=wsMeta.trTeams;
  const pIds=(trT&&trT.t1&&trT.t2&&ids.includes(trT.t1[0])&&ids.includes(trT.t2[0]))?[trT.t1[0],trT.t2[0]]:ids.slice(0,2);
  const nextRound=isFresh?1:((+wsOnState.round||0)+1);
  const gridSize=+wsMeta.gridSize===8?8:10;
  const streakShot=wsMeta.streakShot!==false;
  const scores=isFresh?{}:{...(wsOnState.scores||{})};
  pIds.forEach(id=>{if(scores[id]==null)scores[id]=0});
  await remove(wsR("scVotes")).catch(()=>{});
  await set(wsR("scState"),{
    hostUid:H.uid,phase:"placing",round:nextRound,gridSize,streakShot,
    order:pIds,ready:{},shots:{},sunk:{},lastShot:{},scores,
    turnUid:"",winnerUid:"",revealedFleets:{},
    actionSeq:(+wsOnState.actionSeq||0)+1,
    lastEvent:"⚓ Both Admirals: deploy your 5 ships secretly!",lastTone:"",lastEventTs:Date.now()
  });
}

async function wsOnLockMyFleet(){
  if(!wsRoom||wsOnState.phase!=="placing")return;
  const N=+wsOnState.gridSize||10;
  const defs=wsFleetDef(N);
  if(wsMyShips.length<defs.length)throw Error("Place all "+defs.length+" ships first.");
  const rnd=+wsOnState.round||1;
  wsMyReadySent=true;
  await set(wsR("scAnswers/"+rnd+"/"+H.uid),{ships:wsMyShips,ready:true,ts:Date.now()});
  await set(wsR("scVotes/ready_"+H.uid),{uid:H.uid,round:rnd,ts:Date.now()});
  if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn");
  ppRender();
}

async function wsHostCheckBothReady(votesObj){
  if(!wsRoom||wsOnState.phase!=="placing")return;
  const order=Array.isArray(wsOnState.order)?wsOnState.order:[];
  if(order.length<2)return;
  const rnd=+wsOnState.round||1;
  const readyMap={};
  order.forEach(id=>{if(votesObj["ready_"+id]?.round===rnd)readyMap[id]=true});
  const curReady=wsOnState.ready||{};
  if(JSON.stringify(readyMap)!==JSON.stringify(curReady)){
    await update(wsR("scState"),{ready:readyMap});
  }
  if(!order.every(id=>readyMap[id]))return;
  // Verify both secret fleets exist in scAnswers
  const [s0,s1]=await Promise.all([get(wsR("scAnswers/"+rnd+"/"+order[0])),get(wsR("scAnswers/"+rnd+"/"+order[1]))]);
  if(!s0.exists()||!s1.exists())return;
  const firstUid=order[(rnd-1)%2];
  await remove(wsR("scVotes")).catch(()=>{});
  await update(wsR("scState"),{
    phase:"playing",turnUid:firstUid,ready:readyMap,
    actionSeq:(+wsOnState.actionSeq||0)+1,
    lastEvent:"⚔️ All fleets locked! "+wsOnName(firstUid)+" fires first!",lastTone:"",lastEventTs:Date.now()
  });
}

async function wsOnFireShot(x,y){
  if(!wsRoom||wsOnState.phase!=="playing"||wsOnState.turnUid!==H.uid)return;
  const myShots=wsOnState.shots?.[H.uid]||{};
  if(myShots[x+"_"+y])return;
  if(window.CHIF_SFX)window.CHIF_SFX.play("wsFire");
  await set(wsR("scVotes/action"),{type:"ws-fire",x,y,byUid:H.uid,seq:+wsOnState.actionSeq||0,ts:Date.now()});
}

async function wsHostProcessShot(act){
  if(act.type!=="ws-fire")return;
  const st=(wsOnState&&wsOnState.phase==="playing"&&+wsOnState.actionSeq===+act.seq)?wsOnState:((await get(wsR("scState"))).val()||{});
  if(st.phase!=="playing")return;
  const seq=+st.actionSeq||0;
  if(+act.seq!==seq||seq<=wsLastSeq||act.byUid!==st.turnUid)return;
  wsLastSeq=seq;
  await remove(wsR("scVotes/action")).catch(()=>{});

  const order=Array.isArray(st.order)?st.order:[];
  const att=act.byUid,def=order.find(id=>id!==att);
  if(!def)return;
  const rnd=+st.round||1;
  const [attSnap,defSnap]=await Promise.all([get(wsR("scAnswers/"+rnd+"/"+att)),get(wsR("scAnswers/"+rnd+"/"+def))]);
  const attShips=attSnap.val()?.ships||[],defShips=defSnap.val()?.ships||[];
  const shots={...(st.shots||{})};
  const attShots={...(shots[att]||{})};
  const sunk={...(st.sunk||{})};
  const attSunk=Array.isArray(sunk[att])?[...sunk[att]]:[];
  const res=wsApplyShot(attShips,defShips,attShots,attSunk,+act.x,+act.y);
  if(!res)return;
  shots[att]=attShots;sunk[att]=attSunk;
  const lastShot={...(st.lastShot||{}),[att]:res.k};
  const coord=wsCoordStr(+act.x,+act.y);
  const now=Date.now();

  if(res.allSunk){
    const scores={...(st.scores||{})};
    scores[att]=(+scores[att]||0)+1;
    await update(wsR("scState"),{
      phase:"finished",winnerUid:att,shots,sunk,lastShot,scores,
      revealedFleets:{[att]:attShips,[def]:defShips},
      actionSeq:seq+1,
      lastEvent:"🏆 "+wsOnName(att)+" sank the final warship ("+res.sunk.name+") at "+coord+"!",
      lastTone:"sunk",lastEventTs:now
    });
    return;
  }

  const keepTurn=res.hit&&st.streakShot!==false;
  const nextTurn=keepTurn?att:def;
  let evTxt="",tone="";
  if(res.sunk){
    evTxt="☠ SUNK! "+wsOnName(att)+" destroyed "+wsOnName(def)+"'s "+res.sunk.name+" at "+coord+"!"+(keepTurn?" Bonus shot!":"");
    tone="sunk";
  }else if(res.hit){
    evTxt="💥 DIRECT HIT! "+wsOnName(att)+" struck "+coord+"!"+(keepTurn?" Fires again!":"");
    tone="hit";
  }else{
    evTxt="🌊 Splash! "+wsOnName(att)+" missed at "+coord+" — "+wsOnName(def)+"'s turn!";
    tone="miss";
  }
  await update(wsR("scState"),{
    shots,sunk,lastShot,turnUid:nextTurn,actionSeq:seq+1,
    lastEvent:evTxt,lastTone:tone,lastEventTs:now
  });
}

// ---------- WARSHIPS RENDERER ----------
function wsClipboardWrap(innerHtml){
  return '<div class="ws-clipboard">'
    +'<div class="sc-clip-wrap"><div class="sc-clip-ring"></div><div class="sc-clip-bar"></div></div>'
    +'<div class="ws-sheet">'+innerHtml+'</div></div>';
}

function wsRender(){
  if(ppScreen==="ws-start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("warships")
      ?('<div class="sc-hero-thumb">'+window.CHIF_ART.imgHtml("warships","","Warships")+'</div>')
      :'<div class="sc-hero-thumb" style="display:grid;place-items:center;font-size:34px">⚓</div>';
    ppMount(
      '<div class="ws-hero">'+artThumb+'<div class="sc-hero-copy"><small>GRAPH-PAPER SEA BATTLE · OFFLINE &amp; ONLINE</small><b>Warships</b><p>Deploy your 5-ship naval fleet on classic blue graph paper. Outsmart the Hunt-and-Target AI, Pass &amp; Play, or battle live Online!</p></div></div>'
      +'<div class="sc-mode-cards">'
      +'<button type="button" class="sc-mode-card m-off" data-pp="ws-go-off"><div class="sc-mode-ico">⚓</div><div><b>Offline Sea Battle (Solo AI &amp; Pass-Play)</b><small>Play solo vs Easy/Medium/Admiral AI, or 2-player Pass &amp; Play with private handoff screens!</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="sc-mode-card m-on" data-pp="ws-go-on"><div class="sc-mode-ico">🌐</div><div><b>Online 1v1 Naval Room (Own Phones)</b><small>Host a 7-char room! Secret simultaneous fleet placement, live hit/sunk radar &amp; instant rematches.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>'
      +(wsCfg.wins?'<div class="sec" style="display:flex;justify-content:space-between;align-items:center"><span>⚓ AI Battles Won</span><b style="color:var(--ac);font-size:18px">'+wsCfg.wins+' '+(wsCfg.wins===1?'Victory':'Victories')+'</b></div>':'')
    );
    return;
  }

  if(ppScreen==="ws-off-setup"){
    ppMount(
      '<div class="sec"><h3>Offline Mode</h3><div class="chips">'
      +'<button type="button" class="chip '+(wsOffMode==="ai"?'on':'')+'" data-pp="ws-off-mode" data-v="ai">🤖 Solo vs AI</button>'
      +'<button type="button" class="chip '+(wsOffMode==="pass"?'on':'')+'" data-pp="ws-off-mode" data-v="pass">👥 2P Pass &amp; Play</button>'
      +'</div></div>'
      +(wsOffMode==="ai"
        ?'<div class="sec"><h3>AI Intelligence</h3><div class="chips">'
          +'<button type="button" class="chip '+(wsCfg.aiDiff==="easy"?'on':'')+'" data-pp="ws-cfg-ai" data-v="easy">🌊 Easy</button>'
          +'<button type="button" class="chip '+(wsCfg.aiDiff==="med"?'on':'')+'" data-pp="ws-cfg-ai" data-v="med">🎯 Medium (Hunt)</button>'
          +'<button type="button" class="chip '+(wsCfg.aiDiff==="hard"?'on':'')+'" data-pp="ws-cfg-ai" data-v="hard">☠ Admiral (Parity)</button>'
          +'</div></div>'
        :'<div class="sec"><h3>Admiral Names</h3>'
          +'<div class="row"><input data-ws-pl="0" value="'+scEsc(wsOffNames[0])+'" placeholder="Admiral 1" maxlength="16"></div>'
          +'<div class="row"><input data-ws-pl="1" value="'+scEsc(wsOffNames[1])+'" placeholder="Admiral 2" maxlength="16"></div></div>')
      +'<div class="sec"><h3>Sea Grid &amp; Rules</h3><div class="chips">'
      +'<button type="button" class="chip '+(wsCfg.gridSize===10?'on':'')+'" data-pp="ws-cfg-size" data-v="10">🗺 10×10 Classic</button>'
      +'<button type="button" class="chip '+(wsCfg.gridSize===8?'on':'')+'" data-pp="ws-cfg-size" data-v="8">⚡ 8×8 Quick</button>'
      +'<button type="button" class="chip '+(wsCfg.streakShot?'on':'')+'" data-pp="ws-cfg-streak">🔥 Streak Shot on Hit: '+(wsCfg.streakShot?'ON':'OFF')+'</button>'
      +'</div></div>'
      +'<button type="button" class="btn" data-pp="ws-off-start">⚓ Deploy Fleet &amp; Start</button>'
    );
    return;
  }

  if(ppScreen==="ws-off-game"&&wsOff){
    if(wsOff.phase==="place-0"||wsOff.phase==="place-1"){
      const pIdx=wsOff.phase==="place-0"?0:1;
      ppMount(wsClipboardWrap(wsPlacePanelHtml(wsOff.ships[pIdx],wsOff.gridSize,wsOff.selShipId,wsOff.orient,{
        heading:wsOff.names[pIdx]+": Deploy Fleet",
        confirmAct:"ws-off-lock-place",
        confirmLabel:wsOff.mode==="pass"&&pIdx===0?"🔒 Lock & Pass to "+wsOff.names[1]:"⚔️ Lock Fleet & Battle!"
      })));
      return;
    }
    if(wsOff.phase==="handoff-place"){
      ppMount(wsClipboardWrap(
        '<div style="text-align:center;padding:30px 12px">'
        +'<div style="font-size:48px">🔒</div>'
        +'<div class="sc-round-kicker" style="color:#1d4e7d">FLEET HIDDEN · PASS DEVICE</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:26px;color:#102a45;margin:6px 0 10px">Pass to '+scEsc(wsOff.names[1])+'</h2>'
        +'<p style="font-size:13px;color:#334e68;margin:0 0 18px">'+scEsc(wsOff.names[0])+'’s fleet is locked! Tap below when ready to place your ships.</p>'
        +'<button type="button" class="sc-paper-btn ink" data-pp="ws-off-p2-place">⚓ Place '+scEsc(wsOff.names[1])+'’s Fleet</button>'
        +'</div>'
      ));
      return;
    }
    if(wsOff.phase==="handoff"){
      const curName=wsOff.names[wsOff.turn];
      ppMount(wsClipboardWrap(
        '<div style="text-align:center;padding:28px 12px">'
        +'<div style="font-size:46px">⚓</div>'
        +'<div class="ws-log-bar '+wsOff.lastTone+'" style="margin-bottom:14px">'+scEsc(wsOff.lastEvent)+'</div>'
        +'<div class="sc-round-kicker" style="color:#1d4e7d">NEXT TURN · PASS DEVICE</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:26px;color:#102a45;margin:6px 0 14px">'+scEsc(curName)+'’s Bridge</h2>'
        +'<button type="button" class="sc-paper-btn crimson" data-pp="ws-off-handoff-go">🎯 Open '+scEsc(curName)+'’s Radar</button>'
        +'</div>'
      ));
      return;
    }
    if(wsOff.phase==="over"){
      const w=wsOff.winner;
      const shotsCount=Object.keys(wsOff.shots[w]).length;
      const hitsCount=Object.values(wsOff.shots[w]).filter(v=>v==="H").length;
      const acc=shotsCount?Math.round((hitsCount/shotsCount)*100):0;
      ppMount(wsClipboardWrap(
        '<div style="text-align:center;padding:6px 0 10px">'
        +'<div style="font-size:44px">'+(wsOff.mode==="ai"&&w===1?'💀':'🏆')+'</div>'
        +'<div class="sc-round-kicker" style="color:#1d4e7d">NAVAL BATTLE COMPLETE</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:25px;color:#102a45;margin:4px 0">'+scEsc(wsOff.names[w])+' Wins!</h2>'
        +'<p style="font-size:12.5px;font-weight:800;color:#334e68;margin:2px 0 8px">'+shotsCount+' shots · '+hitsCount+' hits · '+acc+'% accuracy</p>'
        +'</div>'
        +'<div class="ws-dual-reveal">'
          +'<div class="ws-mini-grid-box"><b>'+scEsc(wsOff.names[0])+'’s Fleet</b>'+wsGridHtml({gridSize:wsOff.gridSize,ships:wsOff.ships[0],shots:wsOff.shots[1],sunkShips:wsOff.sunk[1],showShips:true,mode:"view"})+'</div>'
          +'<div class="ws-mini-grid-box"><b>'+scEsc(wsOff.names[1])+'’s Fleet</b>'+wsGridHtml({gridSize:wsOff.gridSize,ships:wsOff.ships[1],shots:wsOff.shots[0],sunkShips:wsOff.sunk[0],showShips:true,mode:"view"})+'</div>'
        +'</div>'
        +'<div class="sc-sheet-actions">'
        +'<button type="button" class="sc-paper-btn emerald" data-pp="ws-off-start">⚔️ Rematch</button>'
        +'<button type="button" class="sc-paper-btn outline" data-pp="ws-go-off">Setup</button>'
        +'</div>'
      ));
      return;
    }

    const viewer=wsOff.mode==="ai"?0:wsOff.turn;
    const enemy=1-viewer;
    const myTurn=wsOff.turn===viewer;
    const showRadar=wsOff.viewTab==="radar";
    ppMount(wsClipboardWrap(
      '<div class="ws-hud-top">'
      +'<span class="ws-turn-badge '+(myTurn?'mine':'')+'">'+(myTurn?'🎯 '+scEsc(wsOff.names[viewer])+' — Fire!':'⏳ '+scEsc(wsOff.names[enemy])+' aiming…')+'</span>'
      +'<span class="ws-stat-chip">Sunk: '+wsOff.sunk[viewer].length+'/5</span>'
      +'</div>'
      +'<div class="ws-log-bar '+wsOff.lastTone+'">'+scEsc(wsOff.lastEvent)+'</div>'
      +'<div class="ws-view-tabs">'
      +'<button type="button" class="ws-vtab '+(showRadar?'on':'')+'" data-pp="ws-tab" data-v="radar">🎯 Enemy Radar ('+Object.keys(wsOff.shots[viewer]).length+')</button>'
      +'<button type="button" class="ws-vtab '+(!showRadar?'on':'')+'" data-pp="ws-tab" data-v="fleet">🚢 Your Fleet ('+(5-wsOff.sunk[enemy].length)+'/5)</button>'
      +'</div>'
      +(showRadar
        ?wsGridHtml({gridSize:wsOff.gridSize,ships:wsOff.ships[enemy],shots:wsOff.shots[viewer],sunkShips:wsOff.sunk[viewer],showShips:false,isRadar:true,mode:myTurn?"fire":"view",action:"ws-cell",lastShot:wsOff.lastShot[viewer]})
         +wsFleetStatusHtml(wsOff.gridSize,wsOff.sunk[viewer],"Enemy Fleet")
        :wsGridHtml({gridSize:wsOff.gridSize,ships:wsOff.ships[viewer],shots:wsOff.shots[enemy],sunkShips:wsOff.sunk[enemy],showShips:true,mode:"view",lastShot:wsOff.lastShot[enemy]})
         +wsFleetStatusHtml(wsOff.gridSize,wsOff.sunk[enemy],"Your Fleet"))
    ));
    return;
  }

  if(ppScreen==="ws-on-start"){
    ppMount(
      '<div class="idg-intro"><b>🌐 Warships Online (1v1)</b><p>Create a 7-character naval room and battle a friend on your own phones! Secret simultaneous fleet deployment, live hit/miss/sunk radar &amp; rematches.</p></div>'
      +'<button type="button" class="btn" data-pp="ws-on-hostform">Host Warships Room</button>'
      +'<button type="button" class="btn ghost" data-pp="ws-on-joinform">Join Room with Code</button>'
    );
    return;
  }

  if(ppScreen==="ws-on-create"||ppScreen==="ws-on-join"){
    const isCreate=ppScreen==="ws-on-create";
    ppMount(
      '<div class="idg-entry-hero"><span>'+(isCreate?'HOST WARSHIPS':'JOIN WARSHIPS')+'</span><b>'+(isCreate?'Open a 1v1 naval battle':'Enter the room code')+'</b><p>'+(isCreate?'Create a live 2-player room and share the 7-character code.':'Enter the 7-character room code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="ws-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+scEsc(wsJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="btn" data-pp="'+(isCreate?'ws-on-make':'ws-on-join')+'" '+(wsBusy?'disabled':'')+'>'+(wsBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Warships Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(ppScreen==="ws-on-lobby"&&wsRoom){
    const ids=wsOnIds();
    const gridSize=+wsMeta.gridSize===8?8:10;
    const streakOn=wsMeta.streakShot!==false;
    const playersHtml=ids.map((id,i)=>{
      const pl=wsOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+scEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:'+SC_AV_COLORS[i%SC_AV_COLORS.length]+';color:#16112e;font-weight:950">'+scEsc((pl.name||"A")[0].toUpperCase())+'</div>';
      return '<div class="idg-player">'+av+'<b>'+scEsc(pl.name||"Admiral")+(id===wsMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
    }).join("");
    const settingsHtml=wsHost?(
      '<div class="sec"><h3>Battle Rules</h3><div class="chips">'
      +'<button type="button" class="chip '+(gridSize===10?'on':'')+'" data-pp="ws-on-set" data-k="gridSize" data-v="10">🗺 10×10 Classic</button>'
      +'<button type="button" class="chip '+(gridSize===8?'on':'')+'" data-pp="ws-on-set" data-k="gridSize" data-v="8">⚡ 8×8 Quick</button>'
      +'<button type="button" class="chip '+(streakOn?'on':'')+'" data-pp="ws-on-set" data-k="streakShot" data-v="'+(streakOn?'0':'1')+'">🔥 Streak Shot: '+(streakOn?'ON':'OFF')+'</button>'
      +'</div></div>'
    ):('<div class="sec"><h3>Battle Rules</h3><p class="idg-small" style="margin:0">🗺 <b>'+gridSize+'×'+gridSize+'</b> Graph Grid · 🔥 Streak Shot on Hit: <b>'+(streakOn?'ON':'OFF')+'</b></p></div>');

    ppMount(
      '<div class="idg-intro"><p style="margin:0;text-align:center">ROOM CODE</p><div class="idg-code">'+scEsc(wsRoom)+'</div><p style="text-align:center">Warships 1v1 · Share with your opponent to join</p></div>'
      +'<div class="sec"><h3>Admirals · '+ids.length+'/2</h3>'+playersHtml+'</div>'
      +settingsHtml
      +(wsHost
        ?'<button type="button" class="btn" data-pp="ws-on-start" '+(ids.length<2?'disabled':'')+'>'+(ids.length<2?'Waiting for Opponent (1/2)…':'⚓ Start Naval Battle')+'</button>'
        :'<div class="cg-wait-box">Waiting for '+scEsc(wsOnName(wsMeta.hostUid))+' to launch the battle…</div>')
      +'<button type="button" class="btn ghost" data-pp="ws-on-leave">'+(wsHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(ppScreen==="ws-on-game"&&wsRoom){
    const st=wsOnState||{};
    const N=+st.gridSize||10;
    const order=Array.isArray(st.order)?st.order:[];
    const enemyUid=order.find(id=>id!==H.uid)||"";
    const scores=st.scores||{};

    if(st.phase==="placing"){
      const myReady=Boolean(wsMyReadySent||st.ready?.[H.uid]);
      const oppReady=Boolean(enemyUid&&st.ready?.[enemyUid]);
      if(myReady){
        ppMount(wsClipboardWrap(
          '<div class="ws-hud-top"><span class="ws-turn-badge won">✅ Your Fleet Locked!</span><span class="ws-stat-chip">'+scEsc(wsOnName(enemyUid))+': '+(oppReady?'Ready ✅':'Deploying…')+'</span></div>'
          +wsGridHtml({gridSize:N,ships:wsMyShips,showShips:true,mode:"view"})
          +'<p style="text-align:center;font-size:13px;font-weight:800;color:#1d4e7d;margin:12px 0 0">Battle launches automatically as soon as '+scEsc(wsOnName(enemyUid))+' locks their ships!</p>'
        ));
      }else{
        ppMount(wsClipboardWrap(
          (oppReady?'<div class="ws-log-bar miss">⚓ '+scEsc(wsOnName(enemyUid))+' is READY and waiting for your fleet!</div>':'')
          +wsPlacePanelHtml(wsMyShips,N,wsSelShipId,wsOrient,{
            heading:"Deploy Secret Fleet",
            confirmAct:"ws-on-lock-fleet",
            confirmLabel:"⚓ Lock Fleet & Ready"
          })
        ));
      }
      return;
    }

    if(st.phase==="finished"){
      const wUid=st.winnerUid||"";
      const myShots=st.shots?.[H.uid]||{};
      const oppShots=st.shots?.[enemyUid]||{};
      const mySunk=Array.isArray(st.sunk?.[H.uid])?st.sunk[H.uid]:[];
      const oppSunk=Array.isArray(st.sunk?.[enemyUid])?st.sunk[enemyUid]:[];
      const rev=st.revealedFleets||{};
      const wShots=st.shots?.[wUid]||{};
      const sc=Object.keys(wShots).length,hc=Object.values(wShots).filter(v=>v==="H").length;
      ppMount(wsClipboardWrap(
        '<div style="text-align:center;padding:6px 0 10px">'
        +'<div style="font-size:44px">'+(wUid===H.uid?'🏆':'💀')+'</div>'
        +'<div class="sc-round-kicker" style="color:#1d4e7d">SERIES: '+scEsc(wsOnName(H.uid))+' '+(+scores[H.uid]||0)+' — '+(+scores[enemyUid]||0)+' '+scEsc(wsOnName(enemyUid))+'</div>'
        +'<h2 style="font-family:Georgia,serif;font-size:25px;color:#102a45;margin:4px 0">'+(wUid===H.uid?'Victory! You Rule the Seas!':scEsc(wsOnName(wUid))+' Wins!')+'</h2>'
        +'<p style="font-size:12.5px;font-weight:800;color:#334e68;margin:2px 0 6px">'+sc+' shots · '+hc+' hits · '+(sc?Math.round(hc/sc*100):0)+'% accuracy</p>'
        +'</div>'
        +'<div class="ws-dual-reveal">'
          +'<div class="ws-mini-grid-box"><b>Your Fleet</b>'+wsGridHtml({gridSize:N,ships:rev[H.uid]||wsMyShips,shots:oppShots,sunkShips:oppSunk,showShips:true,mode:"view"})+'</div>'
          +'<div class="ws-mini-grid-box"><b>'+scEsc(wsOnName(enemyUid))+'’s Fleet</b>'+wsGridHtml({gridSize:N,ships:rev[enemyUid]||[],shots:myShots,sunkShips:mySunk,showShips:true,mode:"view"})+'</div>'
        +'</div>'
        +'<div class="sc-sheet-actions">'
        +(wsHost
          ?'<button type="button" class="sc-paper-btn emerald" data-pp="ws-on-rematch">⚔️ Play Rematch</button><button type="button" class="sc-paper-btn outline" data-pp="ws-on-tolobby">Lobby</button>'
          :'<span style="font-size:13px;color:#334e68;margin:auto">Waiting for '+scEsc(wsOnName(wsMeta.hostUid))+' to start rematch…</span>')
        +'</div>'
      ));
      return;
    }

    const myTurn=st.turnUid===H.uid;
    const myShots=st.shots?.[H.uid]||{};
    const oppShots=st.shots?.[enemyUid]||{};
    const mySunk=Array.isArray(st.sunk?.[H.uid])?st.sunk[H.uid]:[];
    const oppSunk=Array.isArray(st.sunk?.[enemyUid])?st.sunk[enemyUid]:[];
    const showRadar=wsViewTab==="radar";
    ppMount(wsClipboardWrap(
      '<div class="ws-hud-top">'
      +'<span class="ws-turn-badge '+(myTurn?'mine':'')+'">'+(myTurn?'🎯 YOUR TURN — FIRE!':'⏳ '+scEsc(wsOnName(enemyUid))+' aiming…')+'</span>'
      +'<span class="ws-stat-chip">Sunk: '+mySunk.length+'/5</span>'
      +'</div>'
      +'<div class="ws-log-bar '+(st.lastTone||"")+'">'+scEsc(st.lastEvent||"")+'</div>'
      +'<div class="ws-view-tabs">'
      +'<button type="button" class="ws-vtab '+(showRadar?'on':'')+'" data-pp="ws-tab" data-v="radar">🎯 Enemy Radar ('+Object.keys(myShots).length+')</button>'
      +'<button type="button" class="ws-vtab '+(!showRadar?'on':'')+'" data-pp="ws-tab" data-v="fleet">🚢 Your Fleet ('+(5-oppSunk.length)+'/5)</button>'
      +'</div>'
      +(showRadar
        ?wsGridHtml({gridSize:N,ships:[],shots:myShots,sunkShips:mySunk,showShips:false,isRadar:true,mode:myTurn?"fire":"view",action:"ws-on-fire",lastShot:st.lastShot?.[H.uid]||""})
         +wsFleetStatusHtml(N,mySunk,wsOnName(enemyUid)+"’s Fleet")
        :wsGridHtml({gridSize:N,ships:wsMyShips,shots:oppShots,sunkShips:oppSunk,showShips:true,mode:"view",lastShot:st.lastShot?.[enemyUid]||""})
         +wsFleetStatusHtml(N,oppSunk,"Your Fleet"))
    ));
    return;
  }
}

async function wsHandleBack(){
  if(ppScreen==="ws-off-setup"||ppScreen==="ws-on-start"){ppScreen="ws-start";ppRender();return}
  if(ppScreen==="ws-on-create"||ppScreen==="ws-on-join"){ppScreen="ws-on-start";ppRender();return}
  if(ppScreen==="ws-off-game"){
    if(wsOff&&wsOff.phase!=="over"&&!(await CHIF.ui.confirm("Leave this Warships battle and return to setup?")))return;
    wsStopAi();wsOff=null;ppScreen="ws-off-setup";ppRender();return;
  }
  if(wsRoom){
    if(!(await CHIF.ui.confirm(wsHost?"Close this Warships room for everyone?":"Leave this Warships room?")))return;
    await wsOnLeave();return;
  }
  ppMain();
}

function wsActivePlacementContext(){
  if(ppScreen==="ws-off-game"&&wsOff&&(wsOff.phase==="place-0"||wsOff.phase==="place-1")){
    const pIdx=wsOff.phase==="place-0"?0:1;
    return {
      gridSize:wsOff.gridSize,ships:wsOff.ships[pIdx],
      setShips:s=>{wsOff.ships[pIdx]=s},
      getSel:()=>wsOff.selShipId,setSel:v=>{wsOff.selShipId=v},
      getOri:()=>wsOff.orient,setOri:v=>{wsOff.orient=v}
    };
  }
  if(ppScreen==="ws-on-game"&&wsRoom&&wsOnState.phase==="placing"&&!wsMyReadySent){
    return {
      gridSize:+wsOnState.gridSize||10,ships:wsMyShips,
      setShips:s=>{wsMyShips=s},
      getSel:()=>wsSelShipId,setSel:v=>{wsSelShipId=v},
      getOri:()=>wsOrient,setOri:v=>{wsOrient=v}
    };
  }
  return null;
}

async function wsHandleClick(a,btn){
  if(a==="ws-go-off"){ppScreen="ws-off-setup";ppRender();return}
  if(a==="ws-go-on"){ppScreen="ws-on-start";ppRender();return}
  if(a==="ws-off-mode"){wsOffMode=btn.dataset.v==="pass"?"pass":"ai";ppRender();return}
  if(a==="ws-cfg-ai"){wsCfg.aiDiff=["easy","med","hard"].includes(btn.dataset.v)?btn.dataset.v:"med";wsSaveCfg();ppRender();return}
  if(a==="ws-cfg-size"){wsCfg.gridSize=+btn.dataset.v===8?8:10;wsSaveCfg();ppRender();return}
  if(a==="ws-cfg-streak"){wsCfg.streakShot=!wsCfg.streakShot;wsSaveCfg();ppRender();return}
  if(a==="ws-off-start"){wsOffStart();return}
  if(a==="ws-tab"){
    const v=btn.dataset.v==="fleet"?"fleet":"radar";
    if(wsOff)wsOff.viewTab=v;else wsViewTab=v;
    ppRender();return;
  }

  // Shared placement controls (Offline & Online)
  const ctx=wsActivePlacementContext();
  if(ctx&&(a==="ws-pick-ship"||a==="ws-rot"||a==="ws-rand"||a==="ws-clear"||a==="ws-place-cell")){
    const defs=wsFleetDef(ctx.gridSize);
    if(a==="ws-pick-ship"){
      const id=btn.dataset.v;
      ctx.setSel(id);
      const ex=ctx.ships.find(s=>s.id===id);
      if(ex)ctx.setOri(ex.orient);
      ppRender();return;
    }
    if(a==="ws-rot"){
      ctx.setOri(ctx.getOri()==="H"?"V":"H");
      if(window.CHIF_SFX)window.CHIF_SFX.play("chip");
      ppRender();return;
    }
    if(a==="ws-rand"){
      ctx.setShips(wsRandomFleet(ctx.gridSize));
      if(window.CHIF_SFX)window.CHIF_SFX.play("diceLand");
      ppRender();return;
    }
    if(a==="ws-clear"){
      ctx.setShips([]);ctx.setSel(defs[0].id);
      ppRender();return;
    }
    if(a==="ws-place-cell"){
      const x=+btn.dataset.x,y=+btn.dataset.y;
      const hitShip=ctx.ships.find(s=>(s.cells||[]).some(c=>c.x===x&&c.y===y));
      if(hitShip){
        // Pick up existing ship to reposition it
        ctx.setShips(ctx.ships.filter(s=>s.id!==hitShip.id));
        ctx.setSel(hitShip.id);ctx.setOri(hitShip.orient);
        if(window.CHIF_SFX)window.CHIF_SFX.play("soft");
        ppRender();return;
      }
      const placedIds=new Set(ctx.ships.map(s=>s.id));
      const curDef=defs.find(d=>d.id===ctx.getSel()&&!placedIds.has(d.id))||defs.find(d=>!placedIds.has(d.id))||defs.find(d=>d.id===ctx.getSel());
      if(!curDef)return;
      const ori=ctx.getOri();
      if(!wsCanPlace(ctx.ships,ctx.gridSize,curDef.id,x,y,curDef.size,ori)){
        if(window.CHIF_SFX)window.CHIF_SFX.play("penWrong");
        catShowToast("Doesn't fit there — try rotating (↻) or another square!");
        return;
      }
      const nextShips=ctx.ships.filter(s=>s.id!==curDef.id);
      nextShips.push({id:curDef.id,name:curDef.name,size:curDef.size,orient:ori,cells:wsBuildCells(x,y,curDef.size,ori)});
      ctx.setShips(nextShips);
      const nextUnplaced=defs.find(d=>!nextShips.some(s=>s.id===d.id));
      if(nextUnplaced)ctx.setSel(nextUnplaced.id);
      if(window.CHIF_SFX)window.CHIF_SFX.play("woodMove");
      ppRender();return;
    }
  }

  if(a==="ws-off-lock-place"&&wsOff){
    if(wsOff.phase==="place-0"){
      if(wsOff.mode==="ai"){
        wsOff.ships[1]=wsRandomFleet(wsOff.gridSize);
        wsOff.phase="playing";wsOff.turn=0;wsOff.viewTab="radar";
        wsOff.lastEvent="⚔️ Fleets deployed! Tap any square on the Enemy Radar to fire!";
        wsOff.lastTone="";
        if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn");
        ppRender();return;
      }else{
        wsOff.phase="handoff-place";
        if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn");
        ppRender();return;
      }
    }else if(wsOff.phase==="place-1"){
      wsOff.phase="handoff";wsOff.turn=0;wsOff.viewTab="radar";
      wsOff.lastEvent="⚔️ Both fleets locked! "+wsOff.names[0]+" fires first!";
      wsOff.lastTone="";
      if(window.CHIF_SFX)window.CHIF_SFX.play("lockIn");
      ppRender();return;
    }
  }
  if(a==="ws-off-p2-place"&&wsOff){
    wsOff.phase="place-1";wsOff.selShipId=wsFleetDef(wsOff.gridSize)[0].id;wsOff.orient="H";
    ppRender();return;
  }
  if(a==="ws-off-handoff-go"&&wsOff){
    wsOff.phase="playing";wsOff.viewTab="radar";ppRender();return;
  }
  if(a==="ws-cell"){wsOffFire(+btn.dataset.x,+btn.dataset.y);return}

  // Online Warships clicks
  if(a==="ws-on-hostform"){H.resetInlineProfile();ppScreen="ws-on-create";ppRender();return}
  if(a==="ws-on-joinform"){H.resetInlineProfile();wsJoinCode="";ppScreen="ws-on-join";ppRender();return}
  if(a==="ws-on-make"){await wsOnCreate();return}
  if(a==="ws-on-join"){await wsOnJoin();return}
  if(a==="ws-on-leave"){await wsOnLeave();return}
  if(a==="ws-on-set"){
    if(!wsHost||!wsRoom)return;
    const k=btn.dataset.k,v=btn.dataset.v;
    if(k==="gridSize")await update(wsR("meta"),{gridSize:+v===8?8:10});
    else if(k==="streakShot")await update(wsR("meta"),{streakShot:v==="1"});
    return;
  }
  if(a==="ws-on-start"){await wsHostStartPlacing(true);return}
  if(a==="ws-on-rematch"){await wsHostStartPlacing(false);return}
  if(a==="ws-on-tolobby"){if(wsHost&&wsRoom)await update(wsR("scState"),{phase:"waiting"});return}
  if(a==="ws-on-lock-fleet"){await wsOnLockMyFleet();return}
  if(a==="ws-on-fire"){await wsOnFireShot(+btn.dataset.x,+btn.dataset.y);return}
}

// Input sync for Hangman & Warships room codes, Pass-Play names & custom word fields
CHIF.input.onInput(["#hm-code", "#hm-on-hint", "#hm-on-solve-inp", "#hm-on-word", "#hm-pass-hint", "#hm-pass-word", "#ws-code", "data-hm-pl", "data-ws-pl"],e=>{
  const t=e.target;
  if(!t)return;
  if(t.id==="hm-code"){hmJoinCode=t.value.toUpperCase();return}
  if(t.id==="ws-code"){wsJoinCode=t.value.toUpperCase();return}
  if(t.id==="hm-pass-word"&&hmOff){hmOff.draftWord=t.value;return}
  if(t.id==="hm-pass-hint"&&hmOff){hmOff.draftHint=t.value;return}
  if(t.id==="hm-on-word"){hmOnCustomWord=t.value;return}
  if(t.id==="hm-on-hint"){hmOnCustomHint=t.value;return}
  if(t.id==="hm-on-solve-inp"){hmOnSolveText=t.value;return}
  if(t.dataset&&t.dataset.hmPl!=null){hmOffPlayers[+t.dataset.hmPl]=t.value;return}
  if(t.dataset&&t.dataset.wsPl!=null){wsOffNames[+t.dataset.wsPl]=t.value;return}
},true);

// Desktop hover ghost-preview while placing Warships + keyboard shortcuts (A-Z Hangman, R rotate Warships)
document.addEventListener("mouseover",e=>{
  const cell=e.target.closest("[data-ws-hover]");
  if(!cell)return;
  const ctx=wsActivePlacementContext();
  if(!ctx)return;
  const grid=cell.closest(".ws-grid");
  if(!grid)return;
  grid.querySelectorAll(".prev-ok,.prev-bad").forEach(el=>el.classList.remove("prev-ok","prev-bad"));
  const [x,y]=cell.dataset.wsHover.split("_").map(Number);
  const defs=wsFleetDef(ctx.gridSize);
  const placedIds=new Set(ctx.ships.map(s=>s.id));
  const curDef=defs.find(d=>d.id===ctx.getSel()&&!placedIds.has(d.id))||defs.find(d=>!placedIds.has(d.id));
  if(!curDef)return;
  const ok=wsCanPlace(ctx.ships,ctx.gridSize,curDef.id,x,y,curDef.size,ctx.getOri());
  const cls=ok?"prev-ok":"prev-bad";
  wsBuildCells(x,y,curDef.size,ctx.getOri()).forEach(c=>{
    const el=grid.querySelector('[data-ws-hover="'+c.x+'_'+c.y+'"]');
    if(el)el.classList.add(cls);
  });
},true);
document.addEventListener("mouseout",e=>{
  const grid=e.target.closest?.(".ws-grid");
  if(grid&&!grid.contains(e.relatedTarget)){
    grid.querySelectorAll(".prev-ok,.prev-bad").forEach(el=>el.classList.remove("prev-ok","prev-bad"));
  }
},true);

document.addEventListener("keydown",e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  const tag=(document.activeElement?.tagName||"").toUpperCase();
  if(tag==="INPUT"||tag==="TEXTAREA")return;
  if(ppScreen==="hm-off-game"&&hmOff&&hmOff.phase==="playing"&&/^[a-zA-Z]$/.test(e.key)){
    hmOffGuessLetter(e.key.toUpperCase());return;
  }
  if(ppScreen==="hm-on-game"&&hmRoom&&hmOnState.phase==="playing"&&hmOnState.turnUid===H.uid&&hmOnState.setterUid!==H.uid&&/^[a-zA-Z]$/.test(e.key)){
    const ch=e.key.toUpperCase();
    if(!(hmOnState.guessed||[]).includes(ch))hmOnSendAction({type:"hm-guess",letter:ch}).catch(()=>{});
    return;
  }
  if((e.key==="r"||e.key==="R")&&wsActivePlacementContext()){
    const ctx=wsActivePlacementContext();
    ctx.setOri(ctx.getOri()==="H"?"V":"H");
    if(window.CHIF_SFX)window.CHIF_SFX.play("chip");
    ppRender();
  }
});




// --- PEN & PAPER PART 2: DOTS & BOXES + 20 QUESTIONS ---

// ============================================================================
// PEN & PAPER GAME 4: DOTS & BOXES (OFFLINE PASS-PLAY + VS AI + ONLINE · 2–4P)
// Uses existing Firebase rules: meta, players, scState, bgAction
// ============================================================================
const DBX_COLORS=[
  {hex:"#2563eb",tint:"rgba(37,99,235,0.22)",glow:"rgba(37,99,235,0.24)",lbl:"Ink Blue"},
  {hex:"#dc2626",tint:"rgba(220,38,38,0.22)",glow:"rgba(220,38,38,0.24)",lbl:"Crimson"},
  {hex:"#16a34a",tint:"rgba(22,163,74,0.22)",glow:"rgba(22,163,74,0.24)",lbl:"Emerald"},
  {hex:"#9333ea",tint:"rgba(147,51,234,0.22)",glow:"rgba(147,51,234,0.24)",lbl:"Plum"}
];

let dbxOff=null,dbxOffNames=["Player 1","Player 2"],dbxOffSize=5,dbxOffVsAi=false,dbxAiTimer=null;
let dbxRoom="",dbxHost=false,dbxSyncErr=false,dbxJoinCode="",dbxBusy=false;
let dbxMeta={},dbxOnPlayers={},dbxOnState={},dbxUn=[],dbxHostBusy=false,dbxLastActTs=0;

function dbxR(p){return ref(db,"rooms/"+dbxRoom+"/"+p)}
function dbxOnIds(){return Object.keys(dbxOnPlayers||{}).sort()}
function dbxOnName(id){return dbxOnPlayers[id]?.name||"Player"}
function dbxStopAi(){if(dbxAiTimer){clearTimeout(dbxAiTimer);dbxAiTimer=null}}
function dbxStopOnline(){dbxUn.forEach(u=>{try{u()}catch(_){}});dbxUn=[]}
function dbxStopAll(){
  dbxStopAi();dbxStopOnline();
  dbxOff=null;dbxRoom="";dbxHost=false;dbxSyncErr=false;dbxMeta={};dbxOnPlayers={};dbxOnState={};dbxLastActTs=0;
}
function dbxOpenGame(){
  scStopOffTimers();scStopOnline();
  if(typeof hmStopAll==="function")hmStopAll();
  if(typeof wsStopAll==="function")wsStopAll();
  if(typeof tqStopAll==="function")tqStopAll();
  dbxStopAll();
  ppErr="";scHowOpen=false;scCustomOpen=false;ppScreen="dbx-start";ppRender();
}

function dbxEdgeKey(type,r,c){return type+"_"+r+"_"+c}
function dbxBoxSidesCount(size,h,v,r,c){
  let n=0;
  if(h[r+"_"+c]!=null)n++;
  if(h[(r+1)+"_"+c]!=null)n++;
  if(v[r+"_"+c]!=null)n++;
  if(v[r+"_"+(c+1)]!=null)n++;
  return n;
}

// Core immutable move evaluator (shared by Offline & Online Host!)
function dbxApplyMove(state,edgeType,r,c,playerIdx){
  const size=+state.size||5;
  const h={...(state.h||{})},v={...(state.v||{})},boxes={...(state.boxes||{})};
  const k=r+"_"+c;
  if(edgeType==="h"){
    if(r<0||r>size||c<0||c>=size||h[k]!=null)return null;
    h[k]=playerIdx;
  }else if(edgeType==="v"){
    if(r<0||r>=size||c<0||c>size||v[k]!=null)return null;
    v[k]=playerIdx;
  }else return null;

  const claimed=[];
  const checkBox=(br,bc)=>{
    if(br<0||br>=size||bc<0||bc>=size)return;
    const bk=br+"_"+bc;
    if(boxes[bk]!=null)return;
    if(dbxBoxSidesCount(size,h,v,br,bc)===4){
      boxes[bk]=playerIdx;claimed.push(bk);
    }
  };
  if(edgeType==="h"){checkBox(r-1,c);checkBox(r,c)}
  else{checkBox(r,c-1);checkBox(r,c)}

  const nPlayers=state.scores.length;
  const scores=[...state.scores];
  scores[playerIdx]=(+scores[playerIdx]||0)+claimed.length;
  const totalBoxes=size*size;
  const doneBoxes=Object.keys(boxes).length;
  const finished=doneBoxes>=totalBoxes;
  const nextTurn=finished?playerIdx:(claimed.length?playerIdx:(playerIdx+1)%nPlayers);
  const nextStreak=claimed.length?((+state.streak||0)+claimed.length):0;

  return {
    h,v,boxes,scores,claimed,finished,
    turnIdx:nextTurn,streak:nextStreak,
    lastEdge:dbxEdgeKey(edgeType,r,c),
    lastBoxes:claimed,
    moveSeq:(+state.moveSeq||0)+1
  };
}

// Smart AI for Offline 1v1 mode: grabs 4th-side boxes, avoids 3rd-side giveaways!
function dbxChooseAiEdge(g){
  const size=g.size,h=g.h,v=g.v;
  const free=[];
  for(let r=0;r<=size;r++)for(let c=0;c<size;c++)if(h[r+"_"+c]==null)free.push({type:"h",r,c});
  for(let r=0;r<size;r++)for(let c=0;c<=size;c++)if(v[r+"_"+c]==null)free.push({type:"v",r,c});
  if(!free.length)return null;
  const scorers=[],safe=[],risky=[];
  for(const e of free){
    const adj=e.type==="h"?[[e.r-1,e.c],[e.r,e.c]]:[[e.r,e.c-1],[e.r,e.c]];
    let completes=0,makesThree=false;
    for(const [br,bc] of adj){
      if(br<0||br>=size||bc<0||bc>=size)continue;
      const cnt=dbxBoxSidesCount(size,h,v,br,bc);
      if(cnt===3)completes++;
      else if(cnt===2)makesThree=true;
    }
    if(completes>0)scorers.push({e,completes});
    else if(!makesThree)safe.push(e);
    else risky.push(e);
  }
  if(scorers.length){
    scorers.sort((a,b)=>b.completes-a.completes);
    return scorers[0].e;
  }
  if(safe.length)return safe[Math.random()*safe.length|0];
  return risky[Math.random()*risky.length|0];
}

// ---------- OFFLINE DOTS & BOXES ----------
function dbxOffStart(){
  dbxStopAi();
  const players=dbxOffVsAi
    ?[{name:(dbxOffNames[0]||"").trim()||"You",ai:false},{name:"Smart Bot",ai:true}]
    :dbxOffNames.map((n,i)=>({name:String(n||"").trim()||("Player "+(i+1)),ai:false}));
  dbxOff={
    size:dbxOffSize,players,
    h:{},v:{},boxes:{},scores:players.map(()=>0),
    turnIdx:0,streak:0,lastEdge:"",lastBoxes:[],moveSeq:0,
    phase:"playing",lastLog:players[0].name+"’s turn — tap any gap between two dots!"
  };
  ppScreen="dbx-off-game";ppRender();
}

function dbxOffPlayEdge(edgeType,r,c){
  const g=dbxOff;if(!g||g.phase!=="playing")return;
  const mover=g.players[g.turnIdx];
  const res=dbxApplyMove(g,edgeType,r,c,g.turnIdx);
  if(!res)return;
  Object.assign(g,res);
  if(res.finished){
    g.phase="finished";
    const maxS=Math.max(...g.scores);
    const wins=g.players.filter((_,i)=>g.scores[i]===maxS).map(p=>p.name);
    g.lastLog=wins.length>1?("🤝 Tie Game between "+wins.join(" & ")+" ("+maxS+" boxes each)!"):("🏆 "+wins[0]+" wins with "+maxS+" boxes!");
    window.CHIF_SFX?.play("win");
  }else if(res.claimed.length){
    g.lastLog="🔥 "+mover.name+" closed "+res.claimed.length+" "+(res.claimed.length>1?"DOUBLE BOXES":"box")+"! Bonus turn!";
    window.CHIF_SFX?.play("dbxBox");
  }else{
    g.lastLog="✏️ "+g.players[g.turnIdx].name+"’s turn to draw a line.";
    window.CHIF_SFX?.play("dbxLine");
  }
  ppRender();
  if(g.phase==="playing"&&g.players[g.turnIdx]?.ai){
    dbxStopAi();
    dbxAiTimer=setTimeout(()=>{
      if(!dbxOff||dbxOff.phase!=="playing"||!dbxOff.players[dbxOff.turnIdx]?.ai)return;
      const mv=dbxChooseAiEdge(dbxOff);
      if(mv)dbxOffPlayEdge(mv.type,mv.r,mv.c);
    },430);
  }
}

// ---------- ONLINE DOTS & BOXES ----------
async function dbxOnCreate(){
  if(dbxBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  dbxBusy=true;ppRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const meta={hostUid:H.uid,gameType:"dotsboxes",gridSize:5};
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/scState"),{hostUid:H.uid,game:"dotsboxes",phase:"waiting",moveSeq:0});
    dbxHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("dotsboxes",code,true,p);
    await dbxOnSync(code,true);
  }finally{dbxBusy=false;if(ppScreen==="dbx-on-create")ppRender();}
}

async function dbxOnJoin(){
  if(dbxBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  dbxBusy=true;ppRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("dbx-code")?.value||dbxJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="dotsboxes")throw Error("That Dots & Boxes room was not found.");
    dbxRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/scState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));dbxRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));dbxRoom="";throw Error("That Dots & Boxes room has closed.")}
    if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));dbxRoom="";throw Error("That Dots & Boxes match has already started.")}
    if(Object.keys(plSnap.val()||{}).length>4){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));dbxRoom="";throw Error("This room is full (max 4 players).")}
    dbxHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("dotsboxes",code,false,p);
    await dbxOnSync(code,false);
  }finally{dbxBusy=false;if(ppScreen==="dbx-on-join")ppRender();}
}

async function dbxOnLeave(){
  const wasHost=dbxHost,rCode=dbxRoom;
  clearSession();stopPresence();dbxStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/scState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  ppOpenHub();
}

async function dbxOnSync(code,isHost){
  dbxStopOnline();
  dbxRoom=code;dbxHost=isHost;dbxSyncErr=false;ppErr="";dbxLastActTs=0;
  ppScreen="dbx-on-lobby";

  dbxUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="dotsboxes"){ppOpenHub();return}
    dbxMeta=s.val()||{};
    if(ppScreen==="dbx-on-lobby")queueDraw("pp",ppRender);
  },e=>{ppErr="Room sync error: "+e.message;dbxSyncErr=true;queueDraw("pp",ppRender)}));

  dbxUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    dbxOnPlayers=chifActivePlayersMap(s.val());
    if(ppScreen==="dbx-on-lobby"||ppScreen==="dbx-on-game")queueDraw("pp",ppRender);
  }));

  dbxUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    const prev=dbxOnState||{};
    const st=s.val()||{};
    dbxOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();dbxStopAll();
      ppScreen="dbx-on-start";ppErr="The host closed the Dots & Boxes room.";ppRender();return;
    }
    if(st.phase==="waiting"){ppScreen="dbx-on-lobby";queueDraw("pp",ppRender);return}
    ppScreen="dbx-on-game";
    if((+st.moveSeq||0)>(+prev.moveSeq||0)){
      if(st.phase==="finished"){window.CHIF_SFX?.play("win");if(typeof chifRewardFromIndexedScores==="function")chifRewardFromIndexedScores("dbx_"+code+"_"+st.moveSeq,st.order||[],st.scores||[],"Dots & Boxes");}
      else if(Array.isArray(st.lastBoxes)&&st.lastBoxes.length)window.CHIF_SFX?.play("dbxBox");
      else window.CHIF_SFX?.play("dbxLine");
    }
    queueDraw("pp",ppRender);
  }));

  dbxUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    const act=s.val();
    if(!act||!dbxRoom)return;
    chifFailoverRun("dbx:"+code,dbxHost||act.byUid===H.uid,dbxHost,()=>dbxHostProcessAction(act,true));
  }));
  ppRender();
}

async function dbxHostStartMatch(){
  if(!dbxHost||!dbxRoom)return;
  const ids=dbxOnIds();
  if(ids.length<2)throw Error("Need at least 2 players to start Dots & Boxes!");
  const size=+dbxMeta.gridSize||5;
  await remove(dbxR("bgAction")).catch(()=>{});
  await set(dbxR("scState"),{
    hostUid:H.uid,game:"dotsboxes",phase:"playing",size,
    order:ids,scores:ids.map(()=>0),turnIdx:0,streak:0,
    h:{},v:{},boxes:{},lastEdge:"",lastBoxes:[],moveSeq:0,
    lastLog:"✏️ "+dbxOnName(ids[0])+" goes first — tap any gap between two dots!"
  });
}

async function dbxHostProcessAction(act,failover=false){
  if((!dbxHost&&!failover)||!dbxRoom||dbxHostBusy)return;
  if(!act.ts||act.ts<=dbxLastActTs)return;
  dbxLastActTs=act.ts;
  dbxHostBusy=true;
  try{
    await remove(dbxR("bgAction")).catch(()=>{});
    const st=dbxOnState||{};
    if(st.phase!=="playing")return;
    const order=Array.isArray(st.order)?st.order:[];
    const tIdx=+st.turnIdx||0;
    if(order[tIdx]!==act.byUid)return;
    if(act.type!=="edge")return;
    const res=dbxApplyMove(st,act.edgeType,+act.r,+act.c,tIdx);
    if(!res)return;
    const mover=dbxOnName(act.byUid);
    let log="";
    if(res.finished){
      const maxS=Math.max(...res.scores);
      const wins=order.filter((_,i)=>res.scores[i]===maxS).map(id=>dbxOnName(id));
      log=wins.length>1?("🤝 Tie between "+wins.join(" & ")+" ("+maxS+" boxes each)!"):("🏆 "+wins[0]+" wins with "+maxS+" boxes!");
    }else if(res.claimed.length){
      log="🔥 "+mover+" closed "+res.claimed.length+" "+(res.claimed.length>1?"DOUBLE BOXES":"box")+"! Extra turn!";
    }else{
      log="✏️ "+dbxOnName(order[res.turnIdx])+"’s turn!";
    }
    await update(dbxR("scState"),{
      phase:res.finished?"finished":"playing",
      h:res.h,v:res.v,boxes:res.boxes,scores:res.scores,
      turnIdx:res.turnIdx,streak:res.streak,lastEdge:res.lastEdge,
      lastBoxes:res.lastBoxes,moveSeq:res.moveSeq,lastLog:log
    });
  }finally{dbxHostBusy=false}
}

// ---------- SHARED SVG BOARD BUILDER (STABLE DOM LAYERS · ZERO FLICKER) ----------
function dbxBoardSvgHtml(size,h,v,boxes,players,lastEdge,lastBoxes,canInteract,curColorHex){
  const pad=28,cell=64;
  const vb=pad*2+size*cell;
  const lastBoxSet=new Set(Array.isArray(lastBoxes)?lastBoxes:[]);
  let out='<svg class="dbx-svg" viewBox="0 0 '+vb+' '+vb+'" style="--cur-pc:'+curColorHex+'">';

  // 1. Fixed-Index Completed Boxes Layer (never shifts sibling indices on claim)
  out+='<g class="dbx-boxes-layer">';
  for(let r=0;r<size;r++){
    for(let c=0;c<size;c++){
      const owner=boxes[r+"_"+c];
      if(owner==null){
        out+='<g data-anim-key="0"></g>';
      }else{
        const col=DBX_COLORS[owner%DBX_COLORS.length];
        const x=pad+c*cell+6,y=pad+r*cell+6,w=cell-12;
        const init=(players[owner]?.name||"P")[0].toUpperCase();
        const popCls=lastBoxSet.has(r+"_"+c)?" pop":"";
        out+='<g class="dbx-box-fill'+popCls+'" data-anim-key="1">'
          +'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" rx="8" fill="'+col.tint+'"/>'
          +'<text class="dbx-box-lbl" x="'+(pad+c*cell+cell/2)+'" y="'+(pad+r*cell+cell/2)+'" font-size="'+(size>=6?24:28)+'" fill="'+col.hex+'">'+scEsc(init)+'</text>'
          +'</g>';
      }
    }
  }
  out+='</g>';

  // 2. Fixed-Index Horizontal Edges Layer
  out+='<g class="dbx-h-layer">';
  for(let r=0;r<=size;r++){
    for(let c=0;c<size;c++){
      const x1=pad+c*cell,y1=pad+r*cell,x2=x1+cell;
      const owner=h[r+"_"+c];
      if(owner!=null){
        const col=DBX_COLORS[owner%DBX_COLORS.length];
        const isLast=lastEdge===dbxEdgeKey("h",r,c);
        out+='<g data-anim-key="1"><line class="dbx-edge-drawn'+(isLast?' latest':'')+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y1+'" stroke="'+col.hex+'"/></g>';
      }else{
        out+='<g data-anim-key="0">'
          +(canInteract?'<line class="dbx-edge-hit" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y1+'" data-pp="dbx-edge" data-et="h" data-r="'+r+'" data-c="'+c+'"/>':'')
          +'<line class="dbx-edge-guide" x1="'+(x1+10)+'" y1="'+y1+'" x2="'+(x2-10)+'" y2="'+y1+'"/>'
          +'</g>';
      }
    }
  }
  out+='</g>';

  // 3. Fixed-Index Vertical Edges Layer
  out+='<g class="dbx-v-layer">';
  for(let r=0;r<size;r++){
    for(let c=0;c<=size;c++){
      const x1=pad+c*cell,y1=pad+r*cell,y2=y1+cell;
      const owner=v[r+"_"+c];
      if(owner!=null){
        const col=DBX_COLORS[owner%DBX_COLORS.length];
        const isLast=lastEdge===dbxEdgeKey("v",r,c);
        out+='<g data-anim-key="1"><line class="dbx-edge-drawn'+(isLast?' latest':'')+'" x1="'+x1+'" y1="'+y1+'" x2="'+x1+'" y2="'+y2+'" stroke="'+col.hex+'"/></g>';
      }else{
        out+='<g data-anim-key="0">'
          +(canInteract?'<line class="dbx-edge-hit" x1="'+x1+'" y1="'+y1+'" x2="'+x1+'" y2="'+y2+'" data-pp="dbx-edge" data-et="v" data-r="'+r+'" data-c="'+c+'"/>':'')
          +'<line class="dbx-edge-guide" x1="'+x1+'" y1="'+(y1+10)+'" x2="'+x1+'" y2="'+(y2-10)+'"/>'
          +'</g>';
      }
    }
  }
  out+='</g>';

  // 4. Static Ink Dots Layer (never re-created during play)
  out+='<g class="dbx-dots-layer">';
  for(let r=0;r<=size;r++){
    for(let c=0;c<=size;c++){
      out+='<circle cx="'+(pad+c*cell)+'" cy="'+(pad+r*cell)+'" r="'+(size>=6?6.5:7.5)+'" fill="#0f172a" stroke="#fbf7eb" stroke-width="2.5"/>';
    }
  }
  out+='</g></svg>';
  return out;
}

function dbxRender(){
  if(ppScreen==="dbx-start"){
    const art=window.CHIF_ART&&window.CHIF_ART.isReady("dotsboxes")
      ?('<div class="sc-hero-thumb">'+window.CHIF_ART.imgHtml("dotsboxes","","Dots & Boxes")+'</div>')
      :'<div class="sc-hero-thumb" style="display:grid;place-items:center;font-size:34px">🟦</div>';
    ppMount(
      '<div class="dbx-hero">'+art+'<div class="sc-hero-copy"><small>DOT-GRID NOTEBOOK · 2–4P</small><b>Dots &amp; Boxes</b><p>Connect adjacent dots with pen strokes. Close the 4th side of a box to stamp your initial and earn a chain bonus turn!</p></div></div>'
      +'<div class="sc-mode-cards">'
      +'<button type="button" class="sc-mode-card m-off" data-pp="dbx-go-off"><div class="sc-mode-ico">📱</div><div><b>Offline Pass-the-Phone (or vs AI)</b><small>2–4 players on one screen, or solo vs Smart Bot! Choose 4×4, 5×5, or 6×6 dot-grid paper.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="sc-mode-card m-on" data-pp="dbx-go-on"><div class="sc-mode-ico">🌐</div><div><b>Online Multiplayer (Own Phones)</b><small>Host a 7-char room for 2–4 friends with instant ink-stroke sync &amp; Universal Quick Join.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>'
    );
    return;
  }

  if(ppScreen==="dbx-off-setup"){
    ppMount(
      '<div class="sec"><h3>Mode</h3><div class="chips">'
      +'<button type="button" class="chip '+(!dbxOffVsAi?'on':'')+'" data-pp="dbx-ai" data-v="0">👥 Pass &amp; Play (2–4P)</button>'
      +'<button type="button" class="chip '+(dbxOffVsAi?'on':'')+'" data-pp="dbx-ai" data-v="1">🤖 Solo vs Smart AI</button>'
      +'</div></div>'
      +'<div class="sec"><h3>Grid Size</h3><div class="chips">'
      +[[4,"4×4 Quick (16 Boxes)"],[5,"5×5 Classic (25 Boxes)"],[6,"6×6 Big (36 Boxes)"]].map(([s,l])=>'<button type="button" class="chip '+(dbxOffSize===s?'on':'')+'" data-pp="dbx-size" data-v="'+s+'">'+l+'</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3><span>'+(dbxOffVsAi?'Your Name':'Players ('+dbxOffNames.length+'/4)')+'</span></h3>'
      +(dbxOffVsAi
        ?'<div class="row"><input data-dbx-pl="0" value="'+scEsc(dbxOffNames[0]||"You")+'" placeholder="Your name" maxlength="16"></div>'
        :dbxOffNames.map((n,i)=>'<div class="row"><span style="width:14px;height:14px;border-radius:4px;background:'+DBX_COLORS[i].hex+';flex:none"></span><input data-dbx-pl="'+i+'" value="'+scEsc(n)+'" placeholder="Player '+(i+1)+'" maxlength="16"><button type="button" class="ib" data-pp="dbx-del-pl" data-i="'+i+'" '+(dbxOffNames.length<=2?'disabled':'')+'>✕</button></div>').join("")
         +(dbxOffNames.length<4?'<button type="button" class="btn ghost" style="margin:6px 0 0;padding:10px" data-pp="dbx-add-pl">+ Add Player</button>':''))
      +'</div>'
      +'<button type="button" class="btn" data-pp="dbx-off-start">✏️ Open Dot-Grid Paper &amp; Play</button>'
    );
    return;
  }

  if(ppScreen==="dbx-off-game"&&dbxOff){
    const g=dbxOff;
    const total=g.size*g.size,left=total-Object.keys(g.boxes).length;
    const curCol=DBX_COLORS[g.turnIdx%DBX_COLORS.length];
    const canTap=g.phase==="playing"&&!g.players[g.turnIdx]?.ai;
    const pods='<div class="dbx-scores">'+g.players.map((p,i)=>{
      const col=DBX_COLORS[i%DBX_COLORS.length];
      return '<div class="dbx-ppod'+(g.phase==="playing"&&i===g.turnIdx?' turn':'')+'" style="--pc:'+col.hex+';--pg:'+col.glow+'">'
        +'<div class="dbx-pav">'+(p.ai?'🤖':scEsc(p.name[0].toUpperCase()))+'</div>'
        +'<div class="dbx-pinfo"><b>'+scEsc(p.name)+'</b><small>'+(g.phase==="playing"&&i===g.turnIdx?'● Drawing':'Boxes')+'</small></div>'
        +'<span class="dbx-ppts">'+(g.scores[i]||0)+'</span></div>';
    }).join("")+'</div>';

    ppMount('<div class="sc-clipboard"><div class="sc-clip-wrap"><div class="sc-clip-ring"></div><div class="sc-clip-bar"></div></div><div class="dbx-sheet">'
      +pods
      +'<div class="dbx-status-bar"><span>'+scEsc(g.lastLog)+'</span>'+(g.streak>=2?'<span class="dbx-combo-pill">🔥 '+g.streak+'× CHAIN</span>':'<span style="font-size:11.5px;color:#475569">'+left+'/'+total+' left</span>')+'</div>'
      +'<div class="dbx-board-wrap">'+dbxBoardSvgHtml(g.size,g.h,g.v,g.boxes,g.players,g.lastEdge,g.lastBoxes,canTap,curCol.hex)+'</div>'
      +(g.phase==="finished"?'<div class="sc-sheet-actions"><button type="button" class="sc-paper-btn ink" data-pp="dbx-off-start">↻ Rematch</button><button type="button" class="sc-paper-btn outline" data-pp="dbx-go-off">Settings</button></div>':'')
      +'</div></div>');
    return;
  }

  if(ppScreen==="dbx-on-start"){
    ppMount(
      '<div class="idg-intro"><b>🌐 Dots &amp; Boxes Online</b><p>Host a 2–4 player dot-grid room and take turns drawing edges live on your own phones!</p></div>'
      +'<button type="button" class="btn" data-pp="dbx-hostform">🟦 Host Dots &amp; Boxes Room</button>'
      +'<button type="button" class="btn ghost" data-pp="dbx-joinform">Join Room with Code</button>'
    );
    return;
  }

  if(ppScreen==="dbx-on-create"||ppScreen==="dbx-on-join"){
    const isCreate=ppScreen==="dbx-on-create";
    ppMount(
      '<div class="idg-entry-hero"><span>'+(isCreate?'HOST DOTS &amp; BOXES':'JOIN DOTS &amp; BOXES')+'</span><b>'+(isCreate?'Open a graph-paper room':'Enter the room code')+'</b><p>'+(isCreate?'Create a 2–4 player online room and share the 7-character code.':'Enter the 7-character room code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="dbx-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+scEsc(dbxJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="btn" data-pp="'+(isCreate?'dbx-make':'dbx-join')+'" '+(dbxBusy?'disabled':'')+'>'+(dbxBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(ppScreen==="dbx-on-lobby"&&dbxRoom){
    const ids=dbxOnIds();
    const gs=+dbxMeta.gridSize||5;
    const plHtml=ids.map((id,i)=>{
      const pl=dbxOnPlayers[id]||{};
      const col=DBX_COLORS[i%DBX_COLORS.length];
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px;border:2px solid '+col.hex+'" src="'+scEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:'+col.hex+';color:#fff;font-weight:950">'+scEsc((pl.name||"P")[0].toUpperCase())+'</div>';
      return '<div class="idg-player">'+av+'<b>'+scEsc(pl.name||"Player")+(id===dbxMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b><span style="margin-left:auto;font-size:11.5px;font-weight:900;color:'+col.hex+'">'+col.lbl+'</span></div>';
    }).join("");
    const setHtml=dbxHost
      ?('<div class="sec"><h3>Grid Size</h3><div class="chips">'+[[4,"4×4 Quick"],[5,"5×5 Classic"],[6,"6×6 Big"]].map(([s,l])=>'<button type="button" class="chip '+(gs===s?'on':'')+'" data-pp="dbx-on-size" data-v="'+s+'">'+l+'</button>').join("")+'</div></div>')
      :('<div class="sec"><h3>Room Settings</h3><p class="idg-small" style="margin:0">🟦 Grid Size: <b>'+gs+'×'+gs+' ('+(gs*gs)+' boxes)</b></p></div>');

    ppMount(
      '<div class="idg-intro"><p style="margin:0;text-align:center">ROOM CODE</p><div class="idg-code">'+scEsc(dbxRoom)+'</div><p style="text-align:center">Dots &amp; Boxes · Share with 2–4 friends</p></div>'
      +'<div class="sec"><h3>Players · '+ids.length+'/4</h3>'+plHtml+'</div>'
      +setHtml
      +(dbxHost
        ?'<button type="button" class="btn" data-pp="dbx-on-start" '+(ids.length<2?'disabled':'')+'>'+(ids.length<2?'Need 2+ Players ('+ids.length+'/2)':'✏️ Start Dots &amp; Boxes')+'</button>'
        :'<div class="cg-wait-box">Waiting for '+scEsc(dbxOnName(dbxMeta.hostUid))+' to start…</div>')
      +'<button type="button" class="btn ghost" data-pp="dbx-on-leave">'+(dbxHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(ppScreen==="dbx-on-game"&&dbxRoom){
    const st=dbxOnState||{};
    const size=+st.size||5,order=Array.isArray(st.order)?st.order:dbxOnIds();
    const tIdx=+st.turnIdx||0,isMyTurn=st.phase==="playing"&&order[tIdx]===H.uid;
    const boxes=st.boxes||{},scores=Array.isArray(st.scores)?st.scores:order.map(()=>0);
    const total=size*size,left=total-Object.keys(boxes).length;
    const curCol=DBX_COLORS[tIdx%DBX_COLORS.length];
    const players=order.map(id=>({id,name:dbxOnName(id),photo:dbxOnPlayers[id]?.photo||""}));
    const pods='<div class="dbx-scores">'+players.map((p,i)=>{
      const col=DBX_COLORS[i%DBX_COLORS.length];
      const av=p.photo?'<img src="'+scEsc(p.photo)+'" alt="">':scEsc(p.name[0].toUpperCase());
      return '<div class="dbx-ppod'+(st.phase==="playing"&&i===tIdx?' turn':'')+'" style="--pc:'+col.hex+';--pg:'+col.glow+'">'
        +'<div class="dbx-pav">'+av+'</div>'
        +'<div class="dbx-pinfo"><b>'+scEsc(p.name)+(p.id===H.uid?' (You)':'')+'</b><small>'+(st.phase==="playing"&&i===tIdx?(p.id===H.uid?'★ YOUR TURN':'● Drawing'):'Boxes')+'</small></div>'
        +'<span class="dbx-ppts">'+(scores[i]||0)+'</span></div>';
    }).join("")+'</div>';

    ppMount('<div class="sc-clipboard"><div class="sc-clip-wrap"><div class="sc-clip-ring"></div><div class="sc-clip-bar"></div></div><div class="dbx-sheet">'
      +pods
      +'<div class="dbx-status-bar"><span>'+scEsc(st.lastLog||"")+'</span>'+((+st.streak||0)>=2?'<span class="dbx-combo-pill">🔥 '+st.streak+'× CHAIN</span>':'<span style="font-size:11.5px;color:#475569">'+left+'/'+total+' left</span>')+'</div>'
      +'<div class="dbx-board-wrap">'+dbxBoardSvgHtml(size,st.h||{},st.v||{},boxes,players,st.lastEdge||"",st.lastBoxes||[],isMyTurn,curCol.hex)+'</div>'
      +(st.phase==="finished"?(dbxHost?'<div class="sc-sheet-actions"><button type="button" class="sc-paper-btn ink" data-pp="dbx-on-start">↻ Rematch</button><button type="button" class="sc-paper-btn outline" data-pp="dbx-on-tolobby">Lobby</button></div>':'<p class="idg-small" style="text-align:center;color:#334155;margin:8px 0 0">Waiting for '+scEsc(dbxOnName(dbxMeta.hostUid))+' to start a rematch…</p>'):'')
      +'</div></div>');
    return;
  }
}

async function dbxHandleBack(){
  if(ppScreen==="dbx-off-setup"||ppScreen==="dbx-on-start"){ppScreen="dbx-start";ppRender();return}
  if(ppScreen==="dbx-on-create"||ppScreen==="dbx-on-join"){ppScreen="dbx-on-start";ppRender();return}
  if(ppScreen==="dbx-off-game"){
    if(dbxOff&&dbxOff.phase==="playing"&&!(await CHIF.ui.confirm("Exit this Dots & Boxes game?")))return;
    dbxStopAi();dbxOff=null;ppScreen="dbx-off-setup";ppRender();return;
  }
  if(dbxRoom){
    if(!(await CHIF.ui.confirm(dbxHost?"Close this Dots & Boxes room for everyone?":"Leave this room?")))return;
    await dbxOnLeave();return;
  }
  ppOpenHub();
}

async function dbxHandleClick(a,btn){
  if(a==="dbx-go-off"){ppScreen="dbx-off-setup";ppRender();return}
  if(a==="dbx-go-on"){ppScreen="dbx-on-start";ppRender();return}
  if(a==="dbx-ai"){dbxOffVsAi=btn.dataset.v==="1";ppRender();return}
  if(a==="dbx-size"){dbxOffSize=+btn.dataset.v||5;ppRender();return}
  if(a==="dbx-add-pl"){if(dbxOffNames.length<4){dbxOffNames.push("Player "+(dbxOffNames.length+1));ppRender()}return}
  if(a==="dbx-del-pl"){const i=+btn.dataset.i;if(dbxOffNames.length>2&&i>=0){dbxOffNames.splice(i,1);ppRender()}return}
  if(a==="dbx-off-start"){dbxOffStart();return}
  if(a==="dbx-edge"){
    const et=btn.dataset.et,r=+btn.dataset.r,c=+btn.dataset.c;
    if(ppScreen==="dbx-off-game"){dbxOffPlayEdge(et,r,c);return}
    if(ppScreen==="dbx-on-game"&&dbxRoom){
      const act={type:"edge",edgeType:et,r,c,byUid:H.uid,ts:Date.now()};
      try{await dbxHostProcessAction(act,true)}
      catch(e){await set(dbxR("bgAction"),act)}
    }
    return;
  }
  if(a==="dbx-hostform"){H.resetInlineProfile();ppScreen="dbx-on-create";ppRender();return}
  if(a==="dbx-joinform"){H.resetInlineProfile();dbxJoinCode="";ppScreen="dbx-on-join";ppRender();return}
  if(a==="dbx-make"){await dbxOnCreate();return}
  if(a==="dbx-join"){await dbxOnJoin();return}
  if(a==="dbx-on-leave"){await dbxOnLeave();return}
  if(a==="dbx-on-size"){if(dbxHost&&dbxRoom)await update(dbxR("meta"),{gridSize:+btn.dataset.v||5});return}
  if(a==="dbx-on-start"){await dbxHostStartMatch();return}
  if(a==="dbx-on-tolobby"){if(dbxHost&&dbxRoom)await update(dbxR("scState"),{phase:"waiting"});return}
}

// ============================================================================
// PEN & PAPER GAME 5: 20 QUESTIONS ONLINE (2–10P · LIVE RUBBER INK STAMPS)
// Options: HELL NO · NO · MAYBE · CLOSE · YES (+ Instant Correct Win Stamp!)
// Uses existing Firebase rules: meta, players, scState, bgAction, wyrVotes/$r/$uid
// ============================================================================
const TQ_CATS=[
  {id:"person",ico:"👤",lbl:"Person"},
  {id:"place",ico:"📍",lbl:"Place"},
  {id:"movie",ico:"🎬",lbl:"Movie / Show"},
  {id:"animal",ico:"🐾",lbl:"Animal"},
  {id:"food",ico:"🍔",lbl:"Food / Drink"},
  {id:"object",ico:"📦",lbl:"Object"},
  {id:"game",ico:"🎮",lbl:"Game / Character"},
  {id:"any",ico:"✨",lbl:"Anything"}
];

const TQ_RANDOM_SECRETS=[
  ["person","Gordon Ramsay"],["person","Taylor Swift"],["person","Albert Einstein"],["person","Bukayo Saka"],["person","David Attenborough"],
  ["person","MrBeast"],["person","Cristiano Ronaldo"],["person","Shakespeare"],["person","Sherlock Holmes"],["person","Batman"],
  ["place","Wetherspoons"],["place","Eiffel Tower"],["place","Big Ben"],["place","The Moon"],["place","Hogwarts"],
  ["place","McDonald's"],["place","Tokyo"],["place","Sahara Desert"],["place","Tesco"],["place","Mount Everest"],
  ["movie","Shrek"],["movie","Harry Potter"],["movie","Breaking Bad"],["movie","Spider-Man"],["movie","Toy Story"],
  ["movie","Stranger Things"],["movie","The Matrix"],["movie","Jurassic Park"],["movie","SpongeBob"],["movie","The Simpsons"],
  ["animal","Penguin"],["animal","Octopus"],["animal","Flamingo"],["animal","Golden Retriever"],["animal","Platypus"],
  ["animal","Capybara"],["animal","Chameleon"],["animal","Great White Shark"],["animal","Hedgehog"],["animal","Panda"],
  ["food","Fish and Chips"],["food","Garlic Bread"],["food","Croissant"],["food","Bubble Tea"],["food","Avocado"],
  ["food","Pepperoni Pizza"],["food","Tiramisu"],["food","Chicken Nuggets"],["food","Marmite"],["food","Doner Kebab"],
  ["object","Toaster"],["object","Traffic Cone"],["object","Toothbrush"],["object","Air Fryer"],["object","Shopping Trolley"],
  ["object","Rubber Duck"],["object","Microwave"],["object","Umbrella"],["object","PlayStation Controller"],["object","Kettle"],
  ["game","Pikachu"],["game","Minecraft Creeper"],["game","Mario"],["game","Monopoly"],["game","Freddy Fazbear"],
  ["game","Master Chief"],["game","Pac-Man"],["game","Uno Reverse Card"],["game","Chess Knight"],["game","Among Us Impostor"]
];

const TQ_QUICK_QS=[
  "Is it alive?","Is it a real person?","Is it bigger than a microwave?",
  "Can you eat or drink it?","Is it fictional?","Would you find it indoors?",
  "Is it famous in the UK?","Does it use electricity?"
];

const TQ_VERDICTS={
  hellno:{lbl:"HELL NO",ico:"🤬",cls:"v-hellno",heat:-12,sfx:"tqHellNo"},
  no:{lbl:"NO",ico:"❌",cls:"v-no",heat:-4,sfx:"soft"},
  maybe:{lbl:"MAYBE",ico:"🤔",cls:"v-maybe",heat:2,sfx:"soft"},
  close:{lbl:"CLOSE!",ico:"🔥",cls:"v-close",heat:18,sfx:"tqClose"},
  yes:{lbl:"YES!",ico:"✅",cls:"v-yes",heat:12,sfx:"tqYes"},
  win:{lbl:"CORRECT!",ico:"🏆",cls:"v-win",heat:100,sfx:"win"}
};

let tqRoom="",tqHost=false,tqSyncErr=false,tqJoinCode="",tqBusy=false;
let tqMeta={},tqOnPlayers={},tqOnState={},tqMySecret=null,tqUn=[],tqHostBusy=false,tqLastActTs=0;
let tqDraftCat="any",tqDraftSecret="",tqDraftHint="",tqAskMode="q",tqDraftQ="",tqSecretHidden=false,tqBonusHintOpen=false;

function tqR(p){return ref(db,"rooms/"+tqRoom+"/"+p)}
function tqOnIds(){return Object.keys(tqOnPlayers||{}).sort()}
function tqOnName(id){return tqOnPlayers[id]?.name||"Player"}
function tqStopOnline(){tqUn.forEach(u=>{try{u()}catch(_){}});tqUn=[]}
function tqStopAll(){
  tqStopOnline();
  tqRoom="";tqHost=false;tqSyncErr=false;tqMeta={};tqOnPlayers={};tqOnState={};tqMySecret=null;
  tqDraftCat="any";tqDraftSecret="";tqDraftHint="";tqAskMode="q";tqDraftQ="";tqSecretHidden=false;tqBonusHintOpen=false;tqLastActTs=0;
}
function tqOpenGame(){
  scStopOffTimers();scStopOnline();
  if(typeof hmStopAll==="function")hmStopAll();
  if(typeof wsStopAll==="function")wsStopAll();
  if(typeof dbxStopAll==="function")dbxStopAll();
  tqStopAll();
  ppErr="";scHowOpen=false;scCustomOpen=false;ppScreen="tq-start";ppRender();
}

function tqHeatLabel(h){
  const v=Math.max(0,Math.min(100,+h||0));
  if(v<=15)return "🥶 Freezing";
  if(v<=35)return "🧊 Cold";
  if(v<=58)return "🌤️ Lukewarm";
  if(v<=80)return "🔥 Getting Warm!";
  return "🌋 SCORCHING HOT!";
}
function tqNorm(s){return String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"")}
function tqLooksLikeMatch(qText,secret){
  const a=tqNorm(qText),b=tqNorm(secret);
  return b.length>=3&&a.includes(b);
}

async function tqOnCreate(){
  if(tqBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  tqBusy=true;ppRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const meta={hostUid:H.uid,gameType:"twentyq",qMax:20,askMode:"open"};
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/scState"),{hostUid:H.uid,game:"twentyq",phase:"waiting",round:0});
    tqHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("twentyq",code,true,p);
    await tqOnSync(code,true);
  }finally{tqBusy=false;if(ppScreen==="tq-on-create")ppRender();}
}

async function tqOnJoin(){
  if(tqBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  tqBusy=true;ppRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("tq-code")?.value||tqJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="twentyq")throw Error("That 20 Questions room was not found.");
    tqRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/scState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));tqRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));tqRoom="";throw Error("That 20 Questions room has closed.")}
    if(Object.keys(plSnap.val()||{}).length>10){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));tqRoom="";throw Error("This room is full (max 10 players).")}
    tqHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("twentyq",code,false,p);
    await tqOnSync(code,false);
  }finally{tqBusy=false;if(ppScreen==="tq-on-join")ppRender();}
}

async function tqOnLeave(){
  const wasHost=tqHost,rCode=tqRoom;
  clearSession();stopPresence();tqStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/scState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  ppOpenHub();
}

async function tqOnSync(code,isHost){
  tqStopOnline();
  tqRoom=code;tqHost=isHost;tqSyncErr=false;ppErr="";tqLastActTs=0;tqMySecret=null;
  ppScreen="tq-on-lobby";

  tqUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="twentyq"){ppOpenHub();return}
    tqMeta=s.val()||{};
    if(ppScreen==="tq-on-lobby")queueDraw("pp",ppRender);
  },e=>{ppErr="Room sync error: "+e.message;tqSyncErr=true;queueDraw("pp",ppRender)}));

  tqUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    tqOnPlayers=chifActivePlayersMap(s.val());
    if(ppScreen==="tq-on-lobby"||ppScreen==="tq-on-game")queueDraw("pp",ppRender);
  }));

  let secUnsub=null,watchedRound=0;
  tqUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    const prev=tqOnState||{};
    const st=s.val()||{};
    tqOnState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();tqStopAll();
      ppScreen="tq-start";ppErr="The host closed the 20 Questions room.";ppRender();return;
    }
    if(st.phase==="waiting"){ppScreen="tq-on-lobby";queueDraw("pp",ppRender);return}
    ppScreen="tq-on-game";

    const rnd=+st.round||0;
    if(rnd!==watchedRound){
      watchedRound=rnd;tqMySecret=null;tqDraftSecret="";tqDraftHint="";tqDraftQ="";tqSecretHidden=false;tqBonusHintOpen=false;
      if(secUnsub){try{secUnsub()}catch(_){}}
      if(rnd>0){
        secUnsub=onValue(ref(db,"rooms/"+code+"/wyrVotes/r"+rnd+"/"+H.uid),ss=>{
          tqMySecret=ss.val()||null;
          if(ppScreen==="tq-on-game")queueDraw("pp",ppRender);
        });
        tqUn.push(secUnsub);
      }
    }
    // Live audio cues on transitions
    if(!prev.pending&&st.pending)window.CHIF_SFX?.play("tqAsk");
    if((+st.qUsed||0)>(+prev.qUsed||0)&&Array.isArray(st.log)&&st.log[0]){
      const vm=TQ_VERDICTS[st.log[0].verdict];
      if(vm?.sfx)window.CHIF_SFX?.play(vm.sfx);
    }else if(prev.phase!=="reveal"&&st.phase==="reveal"){
      window.CHIF_SFX?.play(st.outcome==="guessed"?"win":"alarm");
      if(typeof chifAwardMatchCoins==="function"){
        const wUid=st.outcome==="guessed"?st.winnerUid:st.thinkerUid;
        if(wUid)chifAwardMatchCoins("tq_"+code+"_"+(st.round||1),[wUid],Math.max(2,Object.keys(tqOnPlayers||{}).length),"20 Questions");
      }
    }
    queueDraw("pp",ppRender);
  }));

  tqUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    const act=s.val();
    if(!act||!tqRoom)return;
    chifFailoverRun("tq:"+code,act.byUid===H.uid,tqHost,()=>tqHostProcessAction(act));
  }));
  ppRender();
}

async function tqHostStartRound(nextThinkerUid){
  if(!tqHost||!tqRoom)return;
  const ids=tqOnIds();
  if(ids.length<2)throw Error("Need at least 2 players to start 20 Questions!");
  const prevScores=tqOnState.scores||{};
  const scores={};ids.forEach(id=>{scores[id]=+prevScores[id]||0});
  const round=(+tqOnState.round||0)+1;
  const thinkerUid=(nextThinkerUid&&ids.includes(nextThinkerUid))?nextThinkerUid:ids[(round-1)%ids.length];
  const guessers=ids.filter(id=>id!==thinkerUid);
  await remove(tqR("bgAction")).catch(()=>{});
  await set(tqR("scState"),{
    hostUid:H.uid,game:"twentyq",phase:"setup",round,
    order:ids,thinkerUid,guessers,guesserIdx:0,
    qMax:+tqMeta.qMax||20,askMode:tqMeta.askMode||"open",
    category:"any",hint:"",bonusHint:"",qUsed:0,heat:25,
    pending:null,log:[],scores,
    outcome:"",winnerUid:"",revealedSecret:"",lastNote:""
  });
}

async function tqHostProcessAction(act){
  if(!tqRoom||tqHostBusy)return;
  if(!act.ts||act.ts<=tqLastActTs)return;
  tqLastActTs=act.ts;
  tqHostBusy=true;
  try{
    await remove(tqR("bgAction")).catch(()=>{});
    const st=tqOnState||{};
    const rnd=+st.round||1;

    if(act.type==="lock-secret"&&st.phase==="setup"&&act.byUid===st.thinkerUid){
      await update(tqR("scState"),{
        phase:"playing",
        category:act.category||"any",
        hint:String(act.hint||"").trim().slice(0,90),
        qUsed:0,heat:25,pending:null,log:[]
      });
      return;
    }

    if(act.type==="ask"&&st.phase==="playing"&&!st.pending&&act.byUid!==st.thinkerUid){
      const guessers=Array.isArray(st.guessers)?st.guessers:[];
      if(st.askMode==="turns"&&guessers.length&&guessers[(+st.guesserIdx||0)%guessers.length]!==act.byUid)return;
      const text=String(act.text||"").trim().slice(0,140);
      if(!text)return;
      await update(tqR("scState"),{
        pending:{
          byUid:act.byUid,byName:tqOnName(act.byUid),
          text,isGuess:Boolean(act.isGuess),ts:Date.now()
        }
      });
      return;
    }

    if(act.type==="dismiss-q"&&st.phase==="playing"&&st.pending&&(act.byUid===st.thinkerUid||act.byUid===st.hostUid)){
      await update(tqR("scState"),{pending:null});
      return;
    }

    if(act.type==="bonus-hint"&&st.phase==="playing"&&act.byUid===st.thinkerUid){
      const bh=String(act.text||"").trim().slice(0,100);
      if(bh)await update(tqR("scState"),{bonusHint:bh});
      return;
    }

    if(act.type==="answer"&&st.phase==="playing"&&st.pending&&act.byUid===st.thinkerUid){
      const vKey=act.verdict;
      const vm=TQ_VERDICTS[vKey];
      if(!vm)return;
      const qNum=(+st.qUsed||0)+1;
      const log=Array.isArray(st.log)?[...st.log]:[];
      log.unshift({
        num:qNum,byUid:st.pending.byUid,byName:st.pending.byName,
        text:st.pending.text,isGuess:Boolean(st.pending.isGuess),verdict:vKey
      });
      const guessers=Array.isArray(st.guessers)?st.guessers:[];
      const nextGIdx=guessers.length?((+st.guesserIdx||0)+1)%guessers.length:0;
      const nextHeat=Math.max(5,Math.min(100,(+st.heat||25)+vm.heat));
      const scores={...(st.scores||{})};

      // Win condition: Thinker stamped CORRECT!
      if(vKey==="win"){
        const bonus=qNum<=10?1:0;
        const pts=2+bonus;
        scores[st.pending.byUid]=(+scores[st.pending.byUid]||0)+pts;
        let rev=String(act.secret||"").trim();
        if(!rev){
          const secSnap=await get(tqR("wyrVotes/r"+rnd+"/"+st.thinkerUid));
          rev=secSnap.val()?.secret||"";
        }
        await update(tqR("scState"),{
          phase:"reveal",qUsed:qNum,heat:100,pending:null,log,scores,
          outcome:"guessed",winnerUid:st.pending.byUid,revealedSecret:rev,
          lastNote:"🏆 "+st.pending.byName+" cracked it on Question #"+qNum+"! (+"+pts+" pts"+(bonus?" incl. Speed Bonus!":"")+")"
        });
        return;
      }

      // Out of questions! Thinker wins!
      if(qNum>=(+st.qMax||20)){
        scores[st.thinkerUid]=(+scores[st.thinkerUid]||0)+3;
        let rev=String(act.secret||"").trim();
        if(!rev){
          const secSnap=await get(tqR("wyrVotes/r"+rnd+"/"+st.thinkerUid));
          rev=secSnap.val()?.secret||"";
        }
        await update(tqR("scState"),{
          phase:"reveal",qUsed:qNum,heat:nextHeat,pending:null,log,scores,
          outcome:"stumped",winnerUid:st.thinkerUid,revealedSecret:rev,
          lastNote:"🧠 "+tqOnName(st.thinkerUid)+" stumped the entire room through all "+(+st.qMax||20)+" questions! (+3 pts)"
        });
        return;
      }

      await update(tqR("scState"),{
        qUsed:qNum,heat:nextHeat,pending:null,log,guesserIdx:nextGIdx
      });
      return;
    }

    if(act.type==="reveal-giveup"&&st.phase==="playing"&&(act.byUid===st.thinkerUid||act.byUid===st.hostUid)){
      const scores={...(st.scores||{})};
      scores[st.thinkerUid]=(+scores[st.thinkerUid]||0)+2;
      const secSnap=await get(tqR("wyrVotes/r"+rnd+"/"+st.thinkerUid));
      const rev=secSnap.val()?.secret||"";
      await update(tqR("scState"),{
        phase:"reveal",pending:null,scores,outcome:"stumped",winnerUid:st.thinkerUid,revealedSecret:rev,
        lastNote:"🏳️ Room gave up! "+tqOnName(st.thinkerUid)+" earns +2 pts."
      });
    }
  }finally{tqHostBusy=false}
}

function tqRender(){
  if(ppScreen==="tq-start"){
    const art=window.CHIF_ART&&window.CHIF_ART.isReady("twentyq")
      ?('<div class="sc-hero-thumb">'+window.CHIF_ART.imgHtml("twentyq","","20 Questions")+'</div>')
      :'<div class="sc-hero-thumb" style="display:grid;place-items:center;font-size:34px">❓</div>';
    ppMount(
      '<div class="tq-hero">'+art+'<div class="sc-hero-copy"><small>ONLINE DETECTIVE NOTEPAD · 2–10P</small><b>20 Questions</b><p>Hide a secret on your ruled index card! Stamp every question with Hell No, No, Maybe, Close, or Yes and watch the Heat Meter!</p></div></div>'
      +'<button type="button" class="btn" data-pp="tq-hostform">❓ Host 20 Questions Room</button>'
      +'<button type="button" class="btn ghost" data-pp="tq-joinform">Join Room with Code</button>'
    );
    return;
  }

  if(ppScreen==="tq-on-create"||ppScreen==="tq-on-join"){
    const isCreate=ppScreen==="tq-on-create";
    ppMount(
      '<div class="idg-entry-hero"><span>'+(isCreate?'HOST 20 QUESTIONS':'JOIN 20 QUESTIONS')+'</span><b>'+(isCreate?'Open a detective notepad':'Enter the room code')+'</b><p>'+(isCreate?'Create a live 2–10 player room and share the 7-character code.':'Enter the 7-character code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="tq-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+scEsc(tqJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="btn" data-pp="'+(isCreate?'tq-make':'tq-join')+'" '+(tqBusy?'disabled':'')+'>'+(tqBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(ppScreen==="tq-on-lobby"&&tqRoom){
    const ids=tqOnIds();
    const qMax=+tqMeta.qMax||20;
    const askM=tqMeta.askMode||"open";
    const plHtml=ids.map(id=>{
      const pl=tqOnPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+scEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#0f766e;color:#fff;font-weight:950">'+scEsc((pl.name||"P")[0].toUpperCase())+'</div>';
      return '<div class="idg-player">'+av+'<b>'+scEsc(pl.name||"Player")+(id===tqMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
    }).join("");
    const setHtml=tqHost?(
      '<div class="sec"><h3>Question Limit</h3><div class="chips">'
      +[15,20,25].map(n=>'<button type="button" class="chip '+(qMax===n?'on':'')+'" data-pp="tq-set-qmax" data-v="'+n+'">'+n+' Questions</button>').join("")
      +'</div></div>'
      +'<div class="sec"><h3>Who Can Ask</h3><div class="chips">'
      +'<button type="button" class="chip '+(askM==="open"?'on':'')+'" data-pp="tq-set-amode" data-v="open">⚡ Open Floor (Anyone)</button>'
      +'<button type="button" class="chip '+(askM==="turns"?'on':'')+'" data-pp="tq-set-amode" data-v="turns">🔄 Turn-by-Turn</button>'
      +'</div></div>'
    ):('<div class="sec"><h3>Room Settings</h3><p class="idg-small" style="margin:0">❓ Limit: <b>'+qMax+' Questions</b> · Mode: <b>'+(askM==="turns"?"Turn-by-Turn":"Open Floor")+'</b></p></div>');

    ppMount(
      '<div class="idg-intro"><p style="margin:0;text-align:center">ROOM CODE</p><div class="idg-code">'+scEsc(tqRoom)+'</div><p style="text-align:center">20 Questions · Share with 2–10 friends</p></div>'
      +'<div class="sec"><h3>Players · '+ids.length+'/10</h3>'+plHtml+'</div>'
      +setHtml
      +(tqHost
        ?'<button type="button" class="btn" data-pp="tq-start" '+(ids.length<2?'disabled':'')+'>'+(ids.length<2?'Need 2+ Players ('+ids.length+'/2)':'✏️ Start 20 Questions')+'</button>'
        :'<div class="cg-wait-box">Waiting for '+scEsc(tqOnName(tqMeta.hostUid))+' to start…</div>')
      +'<button type="button" class="btn ghost" data-pp="tq-on-leave">'+(tqHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(ppScreen==="tq-on-game"&&tqRoom){
    const st=tqOnState||{};
    const isThinker=st.thinkerUid===H.uid;
    const catObj=TQ_CATS.find(c=>c.id===st.category)||TQ_CATS[7];
    const order=Array.isArray(st.order)?st.order:tqOnIds();
    const scores=st.scores||{};

    // PHASE 1: THINKER SETS SECRET
    if(st.phase==="setup"){
      if(isThinker){
        ppMount('<div class="sc-clipboard"><div class="sc-clip-wrap"><div class="sc-clip-ring"></div><div class="sc-clip-bar"></div></div><div class="sc-sheet"><div class="sc-sheet-holes"><span></span><span></span><span></span></div><div class="sc-sheet-inner">'
          +'<div class="hm-top-bar"><span class="hm-cat-stamp">🧠 ROUND '+st.round+' · YOU ARE THE THINKER</span><button type="button" class="sc-mini-btn" data-pp="tq-rand-secret">🎲 Random Idea</button></div>'
          +'<p style="font-size:13px;font-weight:750;color:#334155;margin:0 0 8px">Pick a category and write down your secret. Only YOU can see it on your phone!</p>'
          +'<div class="chips" style="margin-bottom:10px">'
          +TQ_CATS.map(c=>'<button type="button" class="sc-mini-btn '+(tqDraftCat===c.id?'allow':'')+'" data-pp="tq-draft-cat" data-v="'+c.id+'">'+c.ico+' '+c.lbl+'</button>').join("")
          +'</div>'
          +'<label style="display:block;font-size:11.5px;font-weight:900;color:#1d3557;margin-bottom:4px">SECRET WORD / THING</label>'
          +'<input id="tq-sec-inp" class="tq-inp-dark" maxlength="44" autocomplete="off" placeholder="e.g. Gordon Ramsay, Air Fryer, Hogwarts…" value="'+scEsc(tqDraftSecret)+'">'
          +'<label style="display:block;font-size:11.5px;font-weight:900;color:#1d3557;margin:9px 0 4px">OPTIONAL 1-LINE CLUE (OR LEAVE BLANK)</label>'
          +'<input id="tq-hint-inp" class="tq-inp-dark" maxlength="80" autocomplete="off" placeholder="e.g. You’ve definitely seen it on TV" value="'+scEsc(tqDraftHint)+'">'
          +'<div class="sc-sheet-actions"><button type="button" class="sc-paper-btn emerald" data-pp="tq-lock-secret">🔒 Lock Secret &amp; Start 20 Questions</button></div>'
          +'</div></div></div>');
      }else{
        ppMount('<div class="sc-clipboard"><div class="sc-clip-wrap"><div class="sc-clip-ring"></div><div class="sc-clip-bar"></div></div><div class="sc-sheet"><div class="sc-sheet-holes"><span></span><span></span><span></span></div><div class="sc-sheet-inner" style="text-align:center;padding:24px 6px">'
          +'<div style="font-size:48px">✏️</div>'
          +'<h2 style="font-family:Georgia,serif;color:#14284b;margin:8px 0 6px">'+scEsc(tqOnName(st.thinkerUid))+' is thinking…</h2>'
          +'<p style="font-size:14px;color:#475569;font-weight:700;margin:0">They’re secretly writing down an answer on their index card. Sharpen your questions!</p>'
          +'</div></div></div>');
      }
      return;
    }

    // PHASE 2: PLAYING
    if(st.phase==="playing"){
      const qUsed=+st.qUsed||0,qMax=+st.qMax||20;
      const heat=+st.heat||25;
      const guessers=Array.isArray(st.guessers)?st.guessers:[];
      const activeGuesserUid=st.askMode==="turns"&&guessers.length?guessers[(+st.guesserIdx||0)%guessers.length]:"";
      const canAsk=!isThinker&&!st.pending&&(st.askMode!=="turns"||activeGuesserUid===H.uid);
      const mySecretWord=tqMySecret?.secret||"";

      const secretStrip=isThinker?('<div class="tq-secret-bar"><div><small>🔒 YOUR PRIVATE SECRET</small><b>'+(tqSecretHidden?'••••••••':scEsc(mySecretWord||"Locked"))+'</b></div>'
        +'<div style="display:flex;gap:5px"><button type="button" class="sc-mini-btn" data-pp="tq-tog-hide">'+(tqSecretHidden?'👁️ Peek':'🙈 Hide')+'</button>'
        +(!st.bonusHint?'<button type="button" class="sc-mini-btn bonus" data-pp="tq-tog-bhint">💡 Hint</button>':'')
        +'</div></div>'):'';

      const bonusHintInput=(isThinker&&tqBonusHintOpen&&!st.bonusHint)?('<div class="tq-ask-box"><input id="tq-bhint-inp" class="tq-inp-dark" maxlength="90" placeholder="Drop a helpful bonus clue…"><div style="display:flex;gap:6px"><button type="button" class="sc-paper-btn ink" style="min-height:38px" data-pp="tq-send-bhint">Send Clue</button><button type="button" class="sc-paper-btn outline" style="min-height:38px" data-pp="tq-tog-bhint">Cancel</button></div></div>'):'';

      const cluesBanner=(st.hint||st.bonusHint)?('<div class="hm-sticky" style="margin-bottom:10px;transform:none"><small>📌 CLUES FROM '+scEsc(tqOnName(st.thinkerUid)).toUpperCase()+'</small>'
        +(st.hint?'<div>• '+scEsc(st.hint)+'</div>':'')
        +(st.bonusHint?'<div style="color:#9a3412">💡 Bonus Clue: '+scEsc(st.bonusHint)+'</div>':'')
        +'</div>'):'';

      // Active Pending Question Card
      let activeBox="";
      if(st.pending){
        const pq=st.pending;
        const looksRight=isThinker&&mySecretWord&&tqLooksLikeMatch(pq.text,mySecretWord);
        activeBox='<div class="tq-pending-card'+(pq.isGuess?' is-guess':'')+'">'
          +'<div class="tq-pending-meta"><span>'+(pq.isGuess?'🎯 DIRECT GUESS':'❓ QUESTION #'+(qUsed+1))+' · '+scEsc(pq.byName)+'</span><span>'+(qMax-qUsed)+' left</span></div>'
          +'<div class="tq-pending-q">“'+scEsc(pq.text)+'”</div>'
          +(looksRight?'<div class="tq-match-hint">✨ Looks like they might have guessed your secret!</div>':'')
          +(isThinker?(
            '<div class="tq-stamps-grid">'
            +'<button type="button" class="tq-sbtn v-hellno" data-pp="tq-ans" data-v="hellno"><span>🤬</span>Hell No</button>'
            +'<button type="button" class="tq-sbtn v-no" data-pp="tq-ans" data-v="no"><span>❌</span>No</button>'
            +'<button type="button" class="tq-sbtn v-maybe" data-pp="tq-ans" data-v="maybe"><span>🤔</span>Maybe</button>'
            +'<button type="button" class="tq-sbtn v-close" data-pp="tq-ans" data-v="close"><span>🔥</span>Close</button>'
            +'<button type="button" class="tq-sbtn v-yes" data-pp="tq-ans" data-v="yes"><span>✅</span>Yes</button>'
            +'</div>'
            +'<div style="display:grid;grid-template-columns:1fr auto;gap:6px">'
              +'<button type="button" class="sc-paper-btn emerald" style="min-height:42px" data-pp="tq-ans" data-v="win">🏆 Correct! They Got It!</button>'
              +'<button type="button" class="sc-paper-btn outline" style="min-height:42px;min-width:0;padding:8px 11px" data-pp="tq-dismiss" title="Dismiss typo">↩</button>'
            +'</div>'
          ):('<div style="text-align:center;font-size:12.5px;font-weight:850;color:#78350f">⏳ Waiting for '+scEsc(tqOnName(st.thinkerUid))+' to stamp an answer…</div>'))
          +'</div>';
      }else if(canAsk){
        activeBox='<div class="tq-ask-box">'
          +'<div class="tq-mode-tabs">'
            +'<button type="button" class="tq-mtab '+(tqAskMode==="q"?'on':'')+'" data-pp="tq-amode" data-v="q">❓ Ask Question #'+(qUsed+1)+'</button>'
            +'<button type="button" class="tq-mtab guess '+(tqAskMode==="g"?'on':'')+'" data-pp="tq-amode" data-v="g">🎯 Direct Guess!</button>'
          +'</div>'
          +(tqAskMode==="q"?('<div class="tq-qchips">'+TQ_QUICK_QS.map(q=>'<button type="button" class="tq-qchip" data-pp="tq-qpick" data-v="'+scEsc(q)+'">'+scEsc(q)+'</button>').join("")+'</div>'):'')
          +'<input id="tq-q-inp" class="tq-inp-dark" maxlength="130" autocomplete="off" placeholder="'+(tqAskMode==="g"?'Type your exact guess (e.g. Is it Shrek?)…':'Ask a yes/no question…')+'" value="'+scEsc(tqDraftQ)+'">'
          +'<button type="button" class="sc-paper-btn '+(tqAskMode==="g"?'crimson':'ink')+'" data-pp="tq-send-q">'+(tqAskMode==="g"?'🎯 Fire Direct Guess':'📨 Ask '+scEsc(tqOnName(st.thinkerUid)))+'</button>'
          +'</div>';
      }else if(!isThinker){
        activeBox='<div style="padding:10px;border-radius:10px;margin-bottom:10px;background:rgba(29,53,87,.08);text-align:center;font-size:13px;font-weight:850;color:#1e3a5f">✏️ Waiting for <b>'+scEsc(tqOnName(activeGuesserUid))+'</b> to ask Question #'+(qUsed+1)+'…</div>';
      }else{
        activeBox='<div style="padding:10px;border-radius:10px;margin-bottom:10px;background:rgba(15,118,110,.09);text-align:center;font-size:13px;font-weight:850;color:#115e59">👂 Ready! Waiting for '+(st.askMode==="turns"?scEsc(tqOnName(activeGuesserUid)):"a guesser")+' to ask Question #'+(qUsed+1)+'…</div>';
      }

      const logArr=Array.isArray(st.log)?st.log:[];
      const logHtml=logArr.length
        ?('<div class="tq-log">'+logArr.map(item=>{
            const vm=TQ_VERDICTS[item.verdict]||TQ_VERDICTS.no;
            return '<div class="tq-log-row'+(item.verdict==="win"?' is-win':'')+'">'
              +'<span class="tq-log-num">#'+item.num+'</span>'
              +'<div class="tq-log-body"><div class="tq-log-who">'+scEsc(item.byName)+(item.isGuess?' · 🎯 GUESS':'')+'</div><div class="tq-log-txt">'+scEsc(item.text)+'</div></div>'
              +'<span class="tq-vstamp '+vm.cls+'">'+vm.ico+' '+vm.lbl+'</span></div>';
          }).join("")+'</div>')
        :'<p style="text-align:center;font-size:12.5px;color:#64748b;font-style:italic;margin:8px 0">No questions asked yet — Q1 starts the hunt!</p>';

      ppMount('<div class="sc-clipboard"><div class="sc-clip-wrap"><div class="sc-clip-ring"></div><div class="sc-clip-bar"></div></div><div class="sc-sheet"><div class="sc-sheet-holes"><span></span><span></span><span></span></div><div class="sc-sheet-inner">'
        +'<div class="hm-top-bar"><span class="hm-cat-stamp">'+catObj.ico+' '+catObj.lbl+'</span><span class="hm-lives-pill'+(qUsed>=qMax-3?' danger':(qUsed>=qMax-7?' warn':''))+'">Q '+qUsed+' / '+qMax+'</span></div>'
        +'<div class="tq-heat-bar"><span class="tq-heat-lbl">'+tqHeatLabel(heat)+'</span><div class="tq-heat-track"><div class="tq-heat-fill" style="width:'+heat+'%"></div></div></div>'
        +secretStrip+bonusHintInput+cluesBanner+activeBox+logHtml
        +((isThinker||tqHost)?'<div class="sc-sheet-actions"><button type="button" class="sc-paper-btn outline" style="min-height:38px;font-size:12.5px" data-pp="tq-giveup">🏳️ Reveal &amp; End Round</button></div>':'')
        +'</div></div></div>');
      return;
    }

    // PHASE 3: REVEAL & SCOREBOARD
    if(st.phase==="reveal"){
      const guessed=st.outcome==="guessed";
      const ranked=[...order].sort((a,b)=>(+scores[b]||0)-(+scores[a]||0));
      const nextThinker=guessed&&st.winnerUid?st.winnerUid:order[(+st.round||1)%order.length];
      const scRows=ranked.map((id,i)=>'<div class="sc-score-row'+(i===0?' top1':'')+'"><b>'+(i===0?'👑 ':((i+1)+'. '))+scEsc(tqOnName(id))+(id===H.uid?' (You)':'')+'</b><span class="sc-score-pts">'+(+scores[id]||0)+'</span></div>').join("");

      ppMount('<div class="sc-clipboard"><div class="sc-clip-wrap"><div class="sc-clip-ring"></div><div class="sc-clip-bar"></div></div><div class="sc-sheet"><div class="sc-sheet-holes"><span></span><span></span><span></span></div><div class="sc-sheet-inner">'
        +'<div class="tq-reveal-card'+(guessed?' won':'')+'">'
          +'<div style="font-size:11px;font-weight:950;letter-spacing:1.5px;color:'+(guessed?'#15803d':'#b45309')+'">'+(guessed?'🏆 MYSTERY SOLVED!':'🧠 ROOM STUMPED!')+'</div>'
          +'<div class="tq-reveal-word">'+scEsc(st.revealedSecret||"Unknown")+'</div>'
          +'<p style="font-size:13.5px;font-weight:800;color:#334155;margin:4px 0 0">'+scEsc(st.lastNote||"")+'</p>'
        +'</div>'
        +'<div style="margin-bottom:10px">'+scRows+'</div>'
        +(tqHost
          ?'<div class="sc-sheet-actions"><button type="button" class="sc-paper-btn emerald" data-pp="tq-next" data-v="'+scEsc(nextThinker)+'">✏️ Next Round ('+scEsc(tqOnName(nextThinker))+' Thinks)</button><button type="button" class="sc-paper-btn outline" data-pp="tq-on-tolobby">Lobby</button></div>'
          :'<p style="text-align:center;font-size:13px;font-weight:800;color:#475569;margin:8px 0 0">Waiting for '+scEsc(tqOnName(tqMeta.hostUid))+' to start Round '+(+st.round+1)+'…</p>')
        +'</div></div></div>');
      return;
    }
  }
}

async function tqHandleBack(){
  if(ppScreen==="tq-on-create"||ppScreen==="tq-on-join"){ppScreen="tq-start";ppRender();return}
  if(tqRoom){
    if(!(await CHIF.ui.confirm(tqHost?"Close this 20 Questions room for everyone?":"Leave this room?")))return;
    await tqOnLeave();return;
  }
  ppOpenHub();
}

async function tqHandleClick(a,btn){
  if(a==="tq-hostform"){H.resetInlineProfile();ppScreen="tq-on-create";ppRender();return}
  if(a==="tq-joinform"){H.resetInlineProfile();tqJoinCode="";ppScreen="tq-on-join";ppRender();return}
  if(a==="tq-make"){await tqOnCreate();return}
  if(a==="tq-join"){await tqOnJoin();return}
  if(a==="tq-on-leave"){await tqOnLeave();return}
  if(a==="tq-set-qmax"){if(tqHost&&tqRoom)await update(tqR("meta"),{qMax:+btn.dataset.v||20});return}
  if(a==="tq-set-amode"){if(tqHost&&tqRoom)await update(tqR("meta"),{askMode:btn.dataset.v==="turns"?"turns":"open"});return}
  if(a==="tq-start"){await tqHostStartRound();return}
  if(a==="tq-next"){await tqHostStartRound(btn.dataset.v);return}
  if(a==="tq-on-tolobby"){if(tqHost&&tqRoom)await update(tqR("scState"),{phase:"waiting"});return}

  if(a==="tq-draft-cat"){tqDraftCat=btn.dataset.v||"any";ppRender();return}
  if(a==="tq-rand-secret"){
    const pick=TQ_RANDOM_SECRETS[Math.random()*TQ_RANDOM_SECRETS.length|0];
    tqDraftCat=pick[0];tqDraftSecret=pick[1];
    window.CHIF_SFX?.play("soft");ppRender();return;
  }
  if(a==="tq-lock-secret"){
    const sec=(document.getElementById("tq-sec-inp")?.value||tqDraftSecret||"").trim().slice(0,44);
    const hint=(document.getElementById("tq-hint-inp")?.value||tqDraftHint||"").trim().slice(0,80);
    if(sec.length<2){catShowToast("Type a secret word first!");return}
    const rnd=+tqOnState.round||1;
    await set(tqR("wyrVotes/r"+rnd+"/"+H.uid),{secret:sec,category:tqDraftCat,ts:Date.now()});
    await set(tqR("bgAction"),{type:"lock-secret",category:tqDraftCat,hint,byUid:H.uid,ts:Date.now()});
    window.CHIF_SFX?.play("lockIn");return;
  }
  if(a==="tq-tog-hide"){tqSecretHidden=!tqSecretHidden;ppRender();return}
  if(a==="tq-tog-bhint"){tqBonusHintOpen=!tqBonusHintOpen;ppRender();return}
  if(a==="tq-send-bhint"){
    const bh=(document.getElementById("tq-bhint-inp")?.value||"").trim();
    if(!bh)return;
    tqBonusHintOpen=false;
    await set(tqR("bgAction"),{type:"bonus-hint",text:bh,byUid:H.uid,ts:Date.now()});
    return;
  }
  if(a==="tq-amode"){tqAskMode=btn.dataset.v==="g"?"g":"q";ppRender();return}
  if(a==="tq-qpick"){
    tqDraftQ=btn.dataset.v||"";
    const inp=document.getElementById("tq-q-inp");
    if(inp){inp.value=tqDraftQ;inp.focus()}else ppRender();
    return;
  }
  if(a==="tq-send-q"){
    const txt=(document.getElementById("tq-q-inp")?.value||tqDraftQ||"").trim().slice(0,130);
    if(!txt){catShowToast("Type your question or guess first!");return}
    tqDraftQ="";
    await set(tqR("bgAction"),{type:"ask",text:txt,isGuess:tqAskMode==="g",byUid:H.uid,ts:Date.now()});
    return;
  }
  if(a==="tq-ans"){
    const v=btn.dataset.v;if(!v)return;
    const sec=tqMySecret?.secret||"";
    await set(tqR("bgAction"),{type:"answer",verdict:v,secret:(v==="win"||((+tqOnState.qUsed||0)+1)>=(+tqOnState.qMax||20))?sec:"",byUid:H.uid,ts:Date.now()});
    return;
  }
  if(a==="tq-dismiss"){await set(tqR("bgAction"),{type:"dismiss-q",byUid:H.uid,ts:Date.now()});return}
  if(a==="tq-giveup"){
    if(!(await CHIF.ui.confirm("End this round and reveal the secret word?")))return;
    await set(tqR("bgAction"),{type:"reveal-giveup",byUid:H.uid,ts:Date.now()});
    return;
  }
}

CHIF.input.onInput(["#dbx-code", "#tq-code", "#tq-hint-inp", "#tq-q-inp", "#tq-sec-inp", "data-dbx-pl"],e=>{
  const t=e.target;if(!t)return;
  if(t.id==="dbx-code"){dbxJoinCode=t.value.toUpperCase();return}
  if(t.id==="tq-code"){tqJoinCode=t.value.toUpperCase();return}
  if(t.dataset&&t.dataset.dbxPl!=null){dbxOffNames[+t.dataset.dbxPl]=t.value;return}
  if(t.id==="tq-sec-inp"){tqDraftSecret=t.value;return}
  if(t.id==="tq-hint-inp"){tqDraftHint=t.value;return}
  if(t.id==="tq-q-inp"){tqDraftQ=t.value;return}
},true);

document.addEventListener("keydown",e=>{
  if(e.key!=="Enter")return;
  if(e.target?.id==="tq-q-inp"){e.preventDefault();tqHandleClick("tq-send-q",e.target)}
},true);



  return {
    id: "penpaper",
    kind: "pp",
    title: "Pen & Paper",
    open: (sub) => {
      if(sub === "scattergories"){ scOpenGame(); return; }
      if(sub === "hangman"){ hmOpenGame(); return; }
      if(sub === "warships"){ wsOpenGame(); return; }
      if(sub === "dotsboxes"){ dbxOpenGame(); return; }
      if(sub === "twentyq"){ tqOpenGame(); return; }
      scOpenGame();
    },
    onSync: async (code, isHost, extra) => {
      const sub = extra?.subgame || "scattergories";
      if(sub === "hangman"){ hmRoom = code; hmHost = isHost; return hmOnSync(code, isHost); }
      if(sub === "warships"){ wsRoom = code; wsHost = isHost; return wsOnSync(code, isHost); }
      if(sub === "dotsboxes"){ dbxRoom = code; dbxHost = isHost; return dbxOnSync(code, isHost); }
      if(sub === "twentyq"){ tqRoom = code; tqHost = isHost; return tqOnSync(code, isHost); }
      scRoom = code; scHost = isHost; return scOnSync(code, isHost);
    },
    stopAll: () => {
      scStopOffTimers(); scStopOnline();
      hmStopAll(); wsStopAll(); dbxStopAll(); tqStopAll();
      ppScreen = ""; ppErr = "";
    },
    render: ppRender,
    getScreen: () => ppScreen,
    getRoom: () => scRoom || hmRoom || wsRoom || dbxRoom || tqRoom || "",
    isHost: () => Boolean(scHost || hmHost || wsHost || dbxHost || tqHost),
    setError: (msg) => { ppErr = msg; ppRender(); },
    retrySync: () => {
      if(scRoom){ if(scSyncErr){ scSyncErr = false; scOnSync(scRoom, scHost); } else scOnCheckHostAuto(); return true; }
      if(hmRoom){ if(hmSyncErr){ hmSyncErr = false; hmOnSync(hmRoom, hmHost); } return true; }
      if(wsRoom){ if(wsSyncErr){ wsSyncErr = false; wsOnSync(wsRoom, wsHost); } return true; }
      if(dbxRoom){ if(dbxSyncErr){ dbxSyncErr = false; dbxOnSync(dbxRoom, dbxHost); } return true; }
      if(tqRoom){ if(tqSyncErr){ tqSyncErr = false; tqOnSync(tqRoom, tqHost); } return true; }
      return false;
    },
    detectOnlineActivity: (rCode) => {
      if(scRoom === rCode) return { gameName: "Scattergories", inLobby: ppScreen === "sc-on-lobby" };
      if(hmRoom === rCode) return { gameName: "Hangman", inLobby: ppScreen === "hm-on-lobby" };
      if(wsRoom === rCode) return { gameName: "Warships", inLobby: ppScreen === "ws-on-lobby" };
      if(dbxRoom === rCode) return { gameName: "Dots & Boxes", inLobby: ppScreen === "dbx-on-lobby" };
      if(tqRoom === rCode) return { gameName: "20 Questions", inLobby: ppScreen === "tq-on-lobby" };
      return null;
    },
    getOfflineActivity: () => (ppScreen && ppScreen !== "hub") ? { status: "offline_game", gameName: "Pen & Paper", room: "" } : null,
    startTournamentOffline: (ps, opts) => {
      const lk = opts?.lk || "";
      if(lk === "scattergories"){ scCfg.players = ps.slice(0, 8); scOffStartMatch(); return; }
      if(lk === "dotsboxes"){ dbxOffNames = ps.slice(0, 4); dbxOffVsAi = false; dbxOffStart(); return; }
    },
    extractTournamentResult: (ctx, h) => {
      if(ppScreen === "sc-on-game" && scRoom && scOnState?.phase === "finished"){
        const sig = "sc:" + scRoom + ":" + (scOnState.round || 1);
        const sp = scOnIds().map(id => ({ name: scOnName(id), score: +(scOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      if(ppScreen === "sc-off-game" && scOff?.phase === "finished"){
        const sig = "scoff:" + (scOff.round || 1);
        const sp = (scOff.players || []).map((nm, i) => ({ name: nm, score: +(scOff.scores?.[i] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      if(ppScreen.startsWith("ws-") && wsRoom && wsOnState?.phase === "finished" && wsOnState.winnerUid){
        const sig = "ws:" + wsRoom + ":" + (wsOnState.round || 1) + ":" + wsOnState.winnerUid;
        const wNm = wsOnPlayers[wsOnState.winnerUid]?.name || "";
        return { sig, rankedNames: h.normL([wNm, ...(wsOnState.order || []).map(id => wsOnPlayers[id]?.name)]), winnerName: wNm, winTeam: h.eval2v2W(wNm), draw: false };
      }
      if(ppScreen === "ws-off-game" && wsOff?.phase === "over" && wsOff.winner >= 0){
        const wNm = wsOff.players?.[wsOff.winner]?.name || "";
        const ord = h.normL([wNm, ...(wsOff.players || []).map(p => p.name)]);
        return { sig: "wsoff:" + wsOff.winner + ":" + (wsOff.shots?.[0]?.length || 0), rankedNames: ord, winnerName: wNm, winTeam: h.eval2v2W(wNm), draw: false };
      }
      if(ppScreen.startsWith("dbx-") && dbxRoom && dbxOnState?.phase === "finished"){
        const sig = "dbx:" + dbxRoom + ":" + (dbxOnState.moveSeq || dbxOnState.round || 1);
        const sp = (dbxOnState.order || []).map((id, i) => ({ name: dbxOnName(id), score: +(dbxOnState.scores?.[i] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      if(ppScreen === "dbx-off-game" && dbxOff?.phase === "finished"){
        const sig = "dbxoff:" + (dbxOff.scores || []).join(",");
        const sp = (dbxOff.players || []).map((p, i) => ({ name: p.name, score: +(dbxOff.scores?.[i] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes(sig, sp);
      }
      if(ppScreen === "hm-off-game" && hmOff && (hmOff.status === "won" || hmOff.status === "lost")){
        const sig = "hmoff:" + (hmOff.round || 1) + ":" + hmOff.status;
        const sp = (hmOff.players || []).map((nm, i) => ({ name: typeof nm === "string" ? nm : (nm?.name || "Player"), score: +(hmOff.scores?.[i] || 0) })).sort((a, b) => b.score - a.score);
        if(sp.length) return h.scoreRes(sig, sp);
      }
      if(hmRoom && hmOnState?.phase === "finished"){
        const sp = Object.keys(hmOnPlayers || {}).map(id => ({ name: hmOnPlayers[id]?.name || "Player", score: +(hmOnState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes("hm:" + hmRoom + ":" + (hmOnState.round || 1), sp);
      }
      if(ppScreen.startsWith("tq-") && tqRoom && tqOnState?.phase === "reveal"){
        const wUid = tqOnState.outcome === "guessed" ? tqOnState.winnerUid : tqOnState.thinkerUid;
        if(wUid){
          const wNm = tqOnPlayers?.[wUid]?.name || "";
          return { sig: "tq:" + tqRoom + ":" + (tqOnState.round || 1) + ":" + wUid, rankedNames: h.normL([wNm, ...Object.values(tqOnPlayers || {}).map(p => p?.name)]), winnerName: wNm, winTeam: h.eval2v2W(wNm), draw: false };
        }
      }
      return null;
    }
  };

}
