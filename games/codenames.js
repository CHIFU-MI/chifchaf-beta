/* ============================================================================
   CHIFCHAF Lazy Game Module — codenames (Phase 13 · v241)
   Loaded on demand via CHIF.loader.load('codenames')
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
// v176: CODENAMES — 5x5 TACTICAL WORD GRID, 360+ WORDS, 3D FLIPS & ONLINE
// ============================================================================
var cnScreen="",cnErr="",cnBusy=false,cnRulesOpen=false,cnCustomOpen=false,cnLogOpen=false;
var cnRoom="",cnHost=false,cnMeta={},cnPlayers={},cnState={},cnUn=[];
var cnOnJoinCode="",cnSelIdx=-1,cnClueWord="",cnClueNum=2,cnOffSpyPeek=false,cnOffSpyShield=false;
var cnOff=null;
var cnCustomDraft="";

const CN_CUSTOM_KEY="chif_codenames_custom_v1";
function cnLoadCustom(){
  try{const a=JSON.parse(localStorage.getItem(CN_CUSTOM_KEY)||"[]");return Array.isArray(a)?a:[]}catch(_){return []}
}
function cnSaveCustom(arr){
  try{localStorage.setItem(CN_CUSTOM_KEY,JSON.stringify(arr.slice(0,120)))}catch(_){}
}

const CN_PACKS={
  classic:{id:"classic",name:"Classic Spy",ico:"🕵️",words:[
    "AGENT","ANCHOR","ANGEL","APPLE","ARM","ATLANTIS","AZTEC","BACK","BALL","BAND",
    "BANK","BARK","BAT","BATTERY","BEACH","BEAR","BEAT","BED","BELL","BELT",
    "BERLIN","BERRY","BILL","BLOCK","BOARD","BOLT","BOMB","BOND","BOOM","BOOT",
    "BOTTLE","BOW","BOX","BRIDGE","BRUSH","BUCK","BUFFALO","BUG","BUTTON","CALF",
    "CANADA","CAP","CAPITAL","CAR","CARD","CARROT","CASINO","CAST","CAT","CELL",
    "CENTER","CHAIR","CHANGE","CHARGE","CHECK","CHEST","CHICK","CHINA","CHOCOLATE","CHURCH",
    "CIRCLE","CLIFF","CLOAK","CLUB","CODE","COLD","COMIC","COMPASS","COMPOUND","CONCERT",
    "CONDUCTOR","CONTRACT","COOK","COPPER","COTTON","COURT","COVER","CRANE","CRASH","CRICKET",
    "CROSS","CROWN","CYCLE","DANCE","DATE","DAY","DEATH","DECK","DEGREE","DIAMOND",
    "DICE","DINOSAUR","DISEASE","DOCTOR","DOG","DRAFT","DRAGON","DRESS","DRILL","DROP",
    "DUCK","DWARF","EAGLE","EGYPT","EMBASSY","ENGINE","ENGLAND","EUROPE","EYE","FACE",
    "FAIR","FALL","FAN","FENCE","FIELD","FIGHTER","FIGURE","FILE","FILM","FIRE"
  ]},
  pop:{id:"pop",name:"Pop & Cinema",ico:"🎬",words:[
    "HOLLYWOOD","OSCAR","WIZARD","VAMPIRE","ZOMBIE","PIRATE","NINJA","ROBOT","ALIEN","HERO",
    "VILLAIN","CASTLE","PORTAL","MATRIX","GALAXY","EMPIRE","REBEL","SABER","SHIELD","HAMMER",
    "SPIDER","JOKER","GOTHAM","AVATAR","TITAN","OGRE","GOBLIN","ELF","PHOENIX","GRIFFIN",
    "UNICORN","KRAKEN","SIREN","SPHINX","GENIE","CURSE","SPELL","POTION","WAND","CAPE",
    "MASK","THRONE","KINGDOM","QUEST","DUNGEON","BOSS","LEVEL","PIXEL","ARCADE","CONSOLE",
    "STREAM","VIRAL","MEME","PODCAST","DISCO","VINYL","GUITAR","PIANO","OPERA","STAGE",
    "SCRIPT","TRAILER","SEQUEL","CAMEO","STUNT","CAMERA","SPOTLIGHT","ENCORE","ALBUM","REMIX",
    "COMEDY","THRILLER","HORROR","MYSTERY","WESTERN","ANIME","MANGA","COSPLAY","TROPHY","LEGEND"
  ]},
  nature:{id:"nature",name:"World & Nature",ico:"🌍",words:[
    "GLACIER","VOLCANO","CANYON","DESERT","JUNGLE","ISLAND","REEF","LAGOON","WATERFALL","GEYSER",
    "TUNDRA","SAVANNA","VALLEY","SUMMIT","HORIZON","ECLIPSE","METEOR","COMET","NEBULA","SATURN",
    "MERCURY","ORBIT","GRAVITY","AURORA","MONSOON","TORNADO","BLIZZARD","THUNDER","RAINBOW","MIRAGE",
    "OCTOPUS","PANTHER","FALCON","DOLPHIN","PENGUIN","CHEETAH","SCORPION","COBRA","SHARK","WHALE",
    "CHAMELEON","FLAMINGO","PEACOCK","WOLF","FOX","OWL","RAVEN","MANTIS","FIREFLY","CORAL",
    "BAMBOO","CACTUS","LOTUS","ORCHID","REDWOOD","WILLOW","IVY","AMBER","EMERALD","SAPPHIRE",
    "OBSIDIAN","QUARTZ","MARBLE","GRANITE","FOSSIL","PARIS","TOKYO","LONDON","CAIRO","ROME",
    "VENICE","SYDNEY","ALPS","SAHARA","AMAZON","EVEREST","NILE","OLYMPUS","PYRAMID","SPHINX"
  ]},
  tech:{id:"tech",name:"Tech, Sport & Food",ico:"⚡",words:[
    "LASER","RADAR","DRONE","SATELLITE","CIRCUIT","SERVER","CIPHER","FIREWALL","QUANTUM","TURBINE",
    "ROCKET","CAPSULE","SUBMARINE","TORPEDO","COCKPIT","RUNWAY","PASSPORT","SUITCASE","COMPASS","BEACON",
    "PENALTY","STRIKER","KEEPER","DERBY","STADIUM","OLYMPICS","MARATHON","SPRINT","KNOCKOUT","RACKET",
    "SERVE","BULLSEYE","CHECKMATE","GAMBIT","ROOK","BISHOP","KNIGHT","JOCKEY","PODIUM","MEDAL",
    "ESPRESSO","CROISSANT","SUSHI","RAMEN","PIZZA","PASTA","TACO","WAFFLE","PRETZEL","CARAMEL",
    "CINNAMON","SAFFRON","TRUFFLE","AVOCADO","MANGO","COCONUT","PISTACHIO","GINGER","HONEY","PEPPER",
    "VINEGAR","MUSTARD","KETCHUP","BURGER","PANCAKE","DONUT","MUFFIN","COOKIE","BROWNIE","GELATO",
    "CHAMPAGNE","MOJITO","COCKTAIL","BARISTA","CHEF","RECIPE","SPICE","BANQUET","BUFFET","PICNIC"
  ]}
};

var cnSetup={
  packs:["classic","pop","nature","tech"]
};

function cnR(p){return ref(db,"rooms/"+cnRoom+"/"+p)}
function cnShuffle(arr){return CHIF.utils.shuffle(arr);}
function cnBuildBoard(packIds){
  const setW=new Set();
  (packIds||["classic"]).forEach(id=>{
    (CN_PACKS[id]?.words||[]).forEach(w=>setW.add(w));
  });
  cnLoadCustom().forEach(w=>setW.add(String(w).toUpperCase()));
  let pool=[...setW];
  if(pool.length<25)CN_PACKS.classic.words.forEach(w=>setW.add(w));
  pool=cnShuffle([...setW]).slice(0,25);
  const startTeam=Math.random()<0.5?"red":"blue";
  const otherTeam=startTeam==="red"?"blue":"red";
  const roles=cnShuffle([
    ...Array(9).fill(startTeam),
    ...Array(8).fill(otherTeam),
    ...Array(7).fill("neu"),
    "asn"
  ]);
  return {
    startTeam,
    cards:pool.map((w,i)=>({w,role:roles[i],rev:false}))
  };
}
function cnCountLeft(cards,team){
  return (cards||[]).filter(c=>c.role===team&&!c.rev).length;
}
function cnValidateClue(rawWord,cards){
  const w=String(rawWord||"").trim().toUpperCase().replace(/[^A-Z0-9'-]/g,"");
  if(!w||w.length<2)return {ok:false,err:"Enter a single clue word!"};
  if(/\s/.test(String(rawWord||"").trim()))return {ok:false,err:"Clue must be ONE word only (no spaces)!"};
  const clash=(cards||[]).find(c=>!c.rev&&(c.w===w||c.w.includes(w)||w.includes(c.w)));
  if(clash)return {ok:false,err:"Clue cannot match an unrevealed board word ("+clash.w+")!"};
  return {ok:true,word:w};
}

function cnOpenGame(){
  cnStopOnline();
  cnScreen="hub";cnErr="";cnRulesOpen=false;cnCustomOpen=false;cnLogOpen=false;cnOff=null;
  window.CHIF_SFX?.play("modal");
  cnRender();
  try{if(typeof chifPushPresenceNow==="function")chifPushPresenceNow(false)}catch(_){}
}
function cnHome(){
  cnStopOnline();
  clearSession();stopPresence();
  cnScreen="";cnErr="";cnRulesOpen=false;cnCustomOpen=false;cnLogOpen=false;cnOff=null;
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else if(typeof bgMain==="function")bgMain();else CHIF.nav.goHome();
  try{if(typeof catApplyHomeUi==="function")catApplyHomeUi(false)}catch(_){}
  try{if(typeof chifPushPresenceNow==="function")chifPushPresenceNow(false)}catch(_){}
}
function cnStopOnline(){
  cnUn.forEach(u=>{try{u()}catch(_){}});cnUn=[];
  cnRoom="";cnHost=false;cnMeta={};cnPlayers={};cnState={};
}

// --- OFFLINE ENGINE (1-PHONE PASS & PLAY) ---
function cnStartOffline(){
  const b=cnBuildBoard(cnSetup.packs);
  cnOff={
    cards:b.cards,
    turn:b.startTeam, // "red" | "blue"
    sub:"clue", // "clue" | "guess" | "finished"
    clue:null,
    guessesLeft:0,
    guessesMade:0,
    winner:"",
    winReason:"",
    log:["🕵️ "+(b.startTeam==="red"?"RED":"BLUE")+" Team goes first (9 Agents to find)!"]
  };
  cnSelIdx=-1;cnClueWord="";cnClueNum=2;cnOffSpyPeek=false;cnOffSpyShield=false;
  cnScreen="off-play";
  window.CHIF_SFX?.play("dxChime");
  cnRender();
}
function cnOffSubmitClue(){
  const O=cnOff;if(!O||O.sub!=="clue")return;
  const v=cnValidateClue(cnClueWord,O.cards);
  if(!v.ok){cnErr=v.err;cnRender();return}
  cnErr="";
  const num=cnClueNum; // 0 = unlimited, 99 = infinity, 1..9 = N+1 guesses
  O.clue={word:v.word,num,team:O.turn};
  O.guessesLeft=(num===0||num===99)?99:(num+1);
  O.guessesMade=0;
  O.sub="guess";
  cnOffSpyPeek=false;cnOffSpyShield=false;cnSelIdx=-1;cnClueWord="";
  O.log.unshift((O.turn==="red"?"🔴 RED":"🔵 BLUE")+" Spymaster: "+v.word+" · "+(num===99?"∞":num));
  window.CHIF_SFX?.play("lockIn");
  cnRender();
}
function cnOffRevealCard(idx){
  const O=cnOff;if(!O||O.sub!=="guess")return;
  const c=O.cards[idx];if(!c||c.rev)return;
  c.rev=true;O.guessesMade++;cnSelIdx=-1;
  const opp=O.turn==="red"?"blue":"red";
  if(c.role==="asn"){
    O.sub="finished";O.winner=opp;
    O.winReason="💀 "+c.w+" WAS THE ASSASSIN! "+(opp==="red"?"RED":"BLUE")+" Team wins instantly!";
    O.log.unshift(O.winReason);
    window.CHIF_SFX?.play("alarm");
    cnRender();return;
  }
  const rLeft=cnCountLeft(O.cards,"red");
  const bLeft=cnCountLeft(O.cards,"blue");
  if(rLeft===0||bLeft===0){
    O.sub="finished";O.winner=rLeft===0?"red":"blue";
    O.winReason="🏆 "+(O.winner==="red"?"RED":"BLUE")+" Team found all their Agents!";
    O.log.unshift(O.winReason);
    window.CHIF_SFX?.play("win");
    cnRender();return;
  }
  if(c.role===O.turn){
    O.log.unshift("✅ "+c.w+" — "+(O.turn==="red"?"RED":"BLUE")+" Agent found!");
    window.CHIF_SFX?.play("coin");
    O.guessesLeft--;
    if(O.guessesLeft<=0){
      O.turn=opp;O.sub="clue";O.clue=null;
    }
  }else if(c.role==="neu"){
    O.log.unshift("🟨 "+c.w+" — Neutral Bystander. Turn passes!");
    window.CHIF_SFX?.play("cardFlip");
    O.turn=opp;O.sub="clue";O.clue=null;
  }else{
    O.log.unshift("💥 "+c.w+" — ENEMY Agent! Turn passes!");
    window.CHIF_SFX?.play("lose");
    O.turn=opp;O.sub="clue";O.clue=null;
  }
  cnRender();
}
function cnOffEndGuess(){
  const O=cnOff;if(!O||O.sub!=="guess"||O.guessesMade<1)return;
  const opp=O.turn==="red"?"blue":"red";
  O.log.unshift("⏭️ "+(O.turn==="red"?"RED":"BLUE")+" ended guessing early.");
  O.turn=opp;O.sub="clue";O.clue=null;cnSelIdx=-1;
  window.CHIF_SFX?.play("soft");
  cnRender();
}

// --- ONLINE ENGINE (FIREBASE bgState) ---
async function cnOnCreate(){
  if(!H.uid)throw Error("Signing in — wait 1 second and tap again.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  await set(ref(db,"rooms/"+code+"/meta"),{gameType:"codenames",hostUid:H.uid,createdAt:Date.now()});
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  await set(ref(db,"rooms/"+code+"/bgState"),{
    hostUid:H.uid,game:"codenames",phase:"waiting",
    cfg:{packs:cnSetup.packs},
    teams:{[H.uid]:"red"},
    spyRed:H.uid,spyBlue:"",
    matchId:Date.now()
  });
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("codenames",code,true,p);
  try{if(typeof chifStatsTrackRoom==="function")chifStatsTrackRoom("codenames","create")}catch(_){}
  await cnOnSync(code,true);
}
async function cnOnJoin(rawCode){
  const domVal=document.getElementById("cn-join-code")?.value||"";
  const code=String(rawCode||domVal||cnOnJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"codenames");
}
async function cnOnSync(code,isHost){
  cnStopOnline();
  cnRoom=code;cnHost=isHost;cnScreen="on-lobby";cnErr="";cnSelIdx=-1;
  cnUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="codenames"){cnOpenGame();return}
    cnMeta=s.val()||{};cnHost=(cnMeta.hostUid===H.uid);
    queueDraw("cn",cnRender);
  }));
  cnUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    cnPlayers=chifActivePlayersMap(s.val());
    queueDraw("cn",cnRender);
  }));
  cnUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){cnScreen="on-lobby";queueDraw("cn",cnRender);return}
    const prev=cnState||{};
    const st=s.val()||{};
    cnState=st;
    if(st.phase==="closed"){
      clearSession();cnStopOnline();cnOpenGame();cnErr="Host closed the operation.";cnRender();return;
    }
    if(st.phase==="waiting"){
      cnScreen="on-lobby";
    }else{
      cnScreen="on-play";
      if(st.phase==="finished"&&prev.phase!=="finished"){
        const myT=st.teams?.[H.uid]||"";
        window.CHIF_SFX?.play(myT===st.winner?"win":"alarm");
        if(typeof chifAwardMatchCoins==="function"&&st.winner){
          const tMap=st.teams||{};
          const winners=Object.keys(tMap).filter(id=>tMap[id]===st.winner);
          const losers=Object.keys(tMap).filter(id=>tMap[id]!==st.winner);
          if(winners.length)chifAwardMatchCoins("cn:"+code+":"+(st.matchId||1),[...winners,...losers],winners.length+losers.length,"Codenames");
        }
      }else if(st.lastSfx&&st.lastSfxTs!==prev.lastSfxTs){
        window.CHIF_SFX?.play(st.lastSfx);
      }
    }
    queueDraw("cn",cnRender);
  }));
  cnRender();
}

function cnOnRoster(){
  const tMap=cnState.teams||{};
  const ids=Object.keys(cnPlayers).filter(id=>!cnPlayers[id]?.spectator);
  const red=[],blue=[];
  ids.forEach((id,i)=>{
    const t=tMap[id]||(i%2===0?"red":"blue");
    if(t==="blue")blue.push(id);else red.push(id);
  });
  return {red,blue};
}
async function cnOnAutoAssign(){
  if(!cnHost||!cnRoom)return;
  const ids=cnShuffle(Object.keys(cnPlayers).filter(id=>!cnPlayers[id]?.spectator));
  const teams={};
  const red=[],blue=[];
  ids.forEach((id,i)=>{
    const t=(i%2===0)?"red":"blue";
    teams[id]=t;if(t==="red")red.push(id);else blue.push(id);
  });
  await update(cnR("bgState"),{teams,spyRed:red[0]||"",spyBlue:blue[0]||""});
  window.CHIF_SFX?.play("coin");
}
async function cnOnStartMatch(){
  if(!cnHost||!cnRoom)return;
  let {red,blue}=cnOnRoster();
  if(cnMeta?.trTeams?.t1&&cnMeta?.trTeams?.t2){const tb=cnMeta.trTeams.t1.filter(id=>cnPlayers[id]),tr=cnMeta.trTeams.t2.filter(id=>cnPlayers[id]);if(tb.length&&tr.length){blue=tb;red=tr;}}
  if(!red.length||!blue.length){cnErr="Need at least 1 player on Red and 1 on Blue!";cnRender();return}
  const teams={};red.forEach(id=>teams[id]="red");blue.forEach(id=>teams[id]="blue");
  const spyRed=red.includes(cnState.spyRed)?cnState.spyRed:red[0];
  const spyBlue=blue.includes(cnState.spyBlue)?cnState.spyBlue:blue[0];
  const cfg=cnState.cfg||{packs:["classic","pop","nature","tech"]};
  const b=cnBuildBoard(cfg.packs);
  await set(cnR("bgState"),{
    hostUid:H.uid,game:"codenames",phase:"playing",
    cfg,teams,spyRed,spyBlue,
    cards:b.cards,turn:b.startTeam,sub:"clue",clue:null,guessesLeft:0,guessesMade:0,
    sugs:{},winner:"",winReason:"",
    log:["🕵️ "+(b.startTeam==="red"?"RED":"BLUE")+" Team moves first (9 Agents)!"],
    lastSfx:"dxChime",lastSfxTs:Date.now(),matchId:Date.now()
  });
}
async function cnOnSubmitClue(){
  if(!cnRoom||cnState.phase!=="playing"||cnState.sub!=="clue")return;
  const needSpy=cnState.turn==="red"?cnState.spyRed:cnState.spyBlue;
  if(H.uid!==needSpy&&!cnHost)return;
  const v=cnValidateClue(cnClueWord,cnState.cards);
  if(!v.ok){cnErr=v.err;cnRender();return}
  cnErr="";
  const num=cnClueNum;
  const log=Array.isArray(cnState.log)?[...cnState.log]:[];
  log.unshift((cnState.turn==="red"?"🔴 RED":"🔵 BLUE")+" Spymaster: "+v.word+" · "+(num===99?"∞":num));
  cnClueWord="";
  await update(cnR("bgState"),{
    clue:{word:v.word,num,team:cnState.turn},
    guessesLeft:(num===0||num===99)?99:(num+1),
    guessesMade:0,sub:"guess",sugs:{},log:log.slice(0,25),
    lastSfx:"lockIn",lastSfxTs:Date.now()
  });
}
async function cnOnToggleSug(idx){
  if(!cnRoom||cnState.phase!=="playing"||cnState.sub!=="guess")return;
  const myT=cnState.teams?.[H.uid]||"";
  const isSpy=(H.uid===cnState.spyRed||H.uid===cnState.spyBlue);
  const teamArr=Object.keys(cnState.teams||{}).filter(id=>cnState.teams[id]===cnState.turn);
  if(myT!==cnState.turn)return;
  if(isSpy&&teamArr.length>1)return;
  const cur=cnState.sugs?.[H.uid];
  cnSelIdx=(cur===idx)?-1:idx;
  await update(cnR("bgState/sugs"),{[H.uid]:(cur===idx)?null:idx});
  window.CHIF_SFX?.play("soft");
  cnRender();
}
async function cnOnRevealCard(idx){
  if(!cnRoom||cnState.phase!=="playing"||cnState.sub!=="guess")return;
  const myT=cnState.teams?.[H.uid]||"";
  const isSpy=(H.uid===cnState.spyRed||H.uid===cnState.spyBlue);
  const teamArr=Object.keys(cnState.teams||{}).filter(id=>cnState.teams[id]===cnState.turn);
  // Allow Operative (or Spymaster if solo on team in 1v1!) to reveal
  if(myT!==cnState.turn&&!cnHost)return;
  if(isSpy&&teamArr.length>1&&!cnHost)return;
  const cards=JSON.parse(JSON.stringify(cnState.cards||[]));
  const c=cards[idx];if(!c||c.rev)return;
  c.rev=true;cnSelIdx=-1;
  const opp=cnState.turn==="red"?"blue":"red";
  const log=Array.isArray(cnState.log)?[...cnState.log]:[];
  const nm=cnPlayers[H.uid]?.name||"Agent";
  if(c.role==="asn"){
    const reason="💀 "+nm+" hit the ASSASSIN ("+c.w+")! "+(opp==="red"?"RED":"BLUE")+" Team wins!";
    log.unshift(reason);
    await update(cnR("bgState"),{cards,phase:"finished",sub:"finished",winner:opp,winReason:reason,sugs:{},log:log.slice(0,25),lastSfx:"alarm",lastSfxTs:Date.now()});
    return;
  }
  const rLeft=cnCountLeft(cards,"red"),bLeft=cnCountLeft(cards,"blue");
  if(rLeft===0||bLeft===0){
    const w=rLeft===0?"red":"blue";
    const reason="🏆 "+(w==="red"?"RED":"BLUE")+" Team uncovered all their Agents!";
    log.unshift(reason);
    await update(cnR("bgState"),{cards,phase:"finished",sub:"finished",winner:w,winReason:reason,sugs:{},log:log.slice(0,25),lastSfx:"win",lastSfxTs:Date.now()});
    return;
  }
  if(c.role===cnState.turn){
    log.unshift("✅ "+nm+" uncovered "+c.w+" ("+(cnState.turn==="red"?"RED":"BLUE")+")!");
    const left=(+cnState.guessesLeft||1)-1;
    const made=(+cnState.guessesMade||0)+1;
    if(left<=0){
      await update(cnR("bgState"),{cards,turn:opp,sub:"clue",clue:null,guessesLeft:0,guessesMade:0,sugs:{},log:log.slice(0,25),lastSfx:"coin",lastSfxTs:Date.now()});
    }else{
      await update(cnR("bgState"),{cards,guessesLeft:left,guessesMade:made,sugs:{},log:log.slice(0,25),lastSfx:"coin",lastSfxTs:Date.now()});
    }
  }else if(c.role==="neu"){
    log.unshift("🟨 "+nm+" picked "+c.w+" (Bystander) — turn passes!");
    await update(cnR("bgState"),{cards,turn:opp,sub:"clue",clue:null,guessesLeft:0,guessesMade:0,sugs:{},log:log.slice(0,25),lastSfx:"cardFlip",lastSfxTs:Date.now()});
  }else{
    log.unshift("💥 "+nm+" picked "+c.w+" (ENEMY Agent!) — turn passes!");
    await update(cnR("bgState"),{cards,turn:opp,sub:"clue",clue:null,guessesLeft:0,guessesMade:0,sugs:{},log:log.slice(0,25),lastSfx:"lose",lastSfxTs:Date.now()});
  }
}
async function cnOnEndGuess(){
  if(!cnRoom||cnState.phase!=="playing"||cnState.sub!=="guess"||(+cnState.guessesMade||0)<1)return;
  const myT=cnState.teams?.[H.uid]||"";
  if(myT!==cnState.turn&&!cnHost)return;
  const opp=cnState.turn==="red"?"blue":"red";
  const log=Array.isArray(cnState.log)?[...cnState.log]:[];
  log.unshift("⏭️ "+(cnState.turn==="red"?"RED":"BLUE")+" ended guessing early.");
  await update(cnR("bgState"),{turn:opp,sub:"clue",clue:null,guessesLeft:0,guessesMade:0,sugs:{},log:log.slice(0,25),lastSfx:"soft",lastSfxTs:Date.now()});
}

// --- RENDER ---
function cnMount(body){
  const key="cn:"+cnScreen+(cnRoom?(":"+(cnState.phase||"")+":"+(cnState.sub||"")+":"+(cnState.turn||"")):"")+(cnOff?(":"+cnOff.sub+":"+cnOff.turn):"");
  renderToApp(key,
    '<div class="row b-page-head">'
      +'<button type="button" class="ib" data-cn="back" aria-label="Back">‹</button>'
      +'<h2 style="white-space:nowrap">🕵️ Codenames</h2>'
      +'<span style="flex:1"></span>'
      +'<button type="button" class="chip" data-cn="custom-open" style="padding:7px 10px;font-size:12.5px;white-space:nowrap;flex:none">+ Words</button>'
      +'<button type="button" class="chip" data-cn="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? Rules</button>'
      +'<button type="button" class="chip" data-cn="home" style="white-space:nowrap;flex:none">Home</button>'
    +'</div>'
    +'<div class="b-flow">'
      +(cnErr?'<div class="idg-error">'+bgEsc(cnErr)+'</div>':'')
      +body
    +'</div>'
    +(cnRulesOpen?cnRulesModalHtml():"")
    +(cnCustomOpen?cnCustomModalHtml():"")
  );
}

function cnRulesModalHtml(){
  return '<div class="cg-modal-bg" data-cn="rules-close"><div class="cg-modal" onclick="event.stopPropagation()">'
    +'<div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>🕵️ How to Play Codenames</h3><button type="button" class="ib" data-cn="rules-close">✕</button></div>'
    +'<div class="idg-small" style="display:flex;flex-direction:column;gap:8px;line-height:1.5">'
      +'<p style="margin:0"><b>1. Two Spy Teams:</b> Red vs Blue compete to uncover all their secret Agents (9 for the starting team, 8 for the second) on the 5×5 word grid.</p>'
      +'<p style="margin:0"><b>2. Spymaster Clue:</b> Only the <b>Spymasters</b> see which words belong to Red, Blue, Bystanders, and the <b>💀 Assassin</b>. On your turn, give a <b>1-word clue + number</b> (e.g. <i>OCEAN · 3</i>).</p>'
      +'<p style="margin:0"><b>3. Field Operatives Guess:</b> Tap cards to uncover them! You get <b>Number + 1</b> guesses (to catch up on earlier clues). Hit a Neutral Bystander or Enemy Agent and your turn ends!</p>'
      +'<p style="margin:0"><b>4. 💀 Avoid the Assassin:</b> Revealing the black Assassin card loses the game immediately!</p>'
    +'</div>'
  +'</div></div>';
}

function cnCustomModalHtml(){
  const list=cnLoadCustom();
  return '<div class="cg-modal-bg" data-cn="custom-close"><div class="cg-modal" onclick="event.stopPropagation()">'
    +'<div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>✍️ Custom Codenames Words ('+list.length+')</h3><button type="button" class="ib" data-cn="custom-close">✕</button></div>'
    +'<p class="idg-small" style="margin:0 0 8px">Add comma-separated words (friends, inside jokes, places):</p>'
    +'<textarea id="cn-c-inp" rows="3" style="width:100%;border-radius:12px;padding:10px;background:#0f172a;color:#fff;border:1px solid #334155" placeholder="ARSENAL, READING, MINECRAFT, KEBAB…">'+bgEsc(cnCustomDraft)+'</textarea>'
    +'<div class="row" style="margin-top:8px"><button type="button" class="ld-btn-gold" style="padding:10px" data-cn="custom-save">+ Add Words</button>'
      +(list.length?'<button type="button" class="btn ghost" style="margin:0;width:auto;padding:10px 12px" data-cn="custom-clear">Clear</button>':'')
    +'</div>'
  +'</div></div>';
}

function cnBoardHtml(cards,showKey,isOnline,canTap,sugsMap){
  const sugsByTile={};
  if(isOnline&&sugsMap){
    Object.entries(sugsMap).forEach(([pid,tidx])=>{
      if(tidx!=null&&tidx>=0){
        if(!sugsByTile[tidx])sugsByTile[tidx]=[];
        sugsByTile[tidx].push((cnPlayers[pid]?.name||"?").slice(0,2).toUpperCase());
      }
    });
  }
  return '<div class="cn-grid">'
    +(cards||[]).map((c,i)=>{
      const spyCls=showKey&&!c.rev?(" spy-"+c.role):"";
      const selCls=(!c.rev&&cnSelIdx===i)?" sel":"";
      const ico=c.role==="asn"?"💀":(c.role==="red"?"🔴":(c.role==="blue"?"🔵":"🟨"));
      const sugs=sugsByTile[i]||[];
      return '<button type="button" class="cn-tile'+(c.rev?' rev':'')+spyCls+selCls+'" data-cn="'+(isOnline?'on-tile':'off-tile')+'" data-v="'+i+'" '+((c.rev||!canTap)?'disabled':'')+'>'
        +'<div class="cn-tile-inner">'
          +'<div class="cn-tile-face cn-tile-front"><span class="cn-w">'+bgEsc(c.w)+'</span>'
            +(sugs.length?'<div class="cn-sugs">'+sugs.map(s=>'<span class="cn-sug-dot">'+bgEsc(s)+'</span>').join("")+'</div>':'')
          +'</div>'
          +'<div class="cn-tile-face cn-tile-back '+c.role+'"><span class="cn-ico">'+ico+'</span><span class="cn-w">'+bgEsc(c.w)+'</span></div>'
        +'</div>'
      +'</button>';
    }).join("")
  +'</div>';
}

function cnClueComposerHtml(isOnline,turnTeam){
  return '<div class="sec" style="margin-top:10px;border-color:'+(turnTeam==="red"?"#ef444466":"#3b82f666")+'">'
    +'<h3><span>🕵️ '+(turnTeam==="red"?"RED":"BLUE")+' Spymaster Clue</span></h3>'
    +'<div class="row">'
      +'<input id="cn-clue-inp" value="'+bgEsc(cnClueWord)+'" placeholder="ONE WORD CLUE…" autocomplete="off" style="text-transform:uppercase;font-weight:900">'
      +'<button type="button" class="ld-btn-gold" style="width:auto;padding:11px 16px;font-size:14px;white-space:nowrap" data-cn="'+(isOnline?'on-clue':'off-clue')+'">Send Clue</button>'
    +'</div>'
    +'<div class="chips" style="margin-top:8px">'
      +[1,2,3,4,5,6,0,99].map(n=>'<button type="button" class="chip '+(cnClueNum===n?'on':'')+'" data-cn="set-cnum" data-v="'+n+'">'+(n===99?'∞':n)+'</button>').join("")
    +'</div>'
  +'</div>';
}

function cnRender(){
  if(!cnScreen)return;
  const art=window.CHIF_ART?.srcFor("codenames")||"";
  const heroArt=art?'<img class="cn-hero-art" src="'+art+'" alt="Codenames">':'';

  if(cnScreen==="hub"){
    cnMount(
      '<div class="cn-hero">'+heroArt
        +'<div class="cn-hero-copy"><small>BOARD &amp; DEDUCTION · 360+ WORDS</small><b>Codenames</b><p>Give clever 1-word clues, connect hidden Agents across a 5×5 tactical dossier &amp; dodge the Obsidian Assassin!</p></div>'
      +'</div>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#dc2626 0%,#1d4ed8 100%);border-color:#fde04788" data-cn="go-on-start">'
        +'<span class="cg-m-ico">🌐</span><div><b>Online Multiplayer (2–14P · Red vs Blue)</b><small>Private Spymaster Key overlay, live Operative tile votes &amp; 3D flips!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#334155 0%,#0f172a 100%);border-color:#94a3b866" data-cn="go-off-setup">'
        +'<span class="cg-m-ico">📱</span><div><b>Pass &amp; Play on 1 Phone (2 Teams)</b><small>Shared 5×5 tabletop grid with shielded Spymaster Key Peek!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
    );
    return;
  }

  if(cnScreen==="on-start"){
    cnMount(
      '<div class="cn-hero">'+heroArt
        +'<div class="cn-hero-copy"><small>ONLINE CODENAMES</small><b>Host or Join an Operation</b><p>Claim Red or Blue Spymaster in the lobby — only Spymasters see the secret colour key!</p></div>'
      +'</div>'
      +'<button type="button" class="ld-btn-gold" data-cn="on-create" '+(cnBusy?'disabled':'')+'>'+(cnBusy?'Creating Operation…':'👑 Host New Online Operation')+'</button>'
      +'<div class="sec idg-code-entry"><h3>Join a Friend’s Operation</h3><div class="row"><input id="cn-join-code" maxlength="7" value="'+bgEsc(cnOnJoinCode)+'" placeholder="7-CHAR CODE"><button type="button" class="chip on" style="padding:12px 16px" data-cn="on-join" '+(cnBusy?'disabled':'')+'>Join</button></div></div>'
    );
    return;
  }

  if(cnScreen==="off-setup"){
    cnMount(
      '<div class="cn-hero">'+heroArt
        +'<div class="cn-hero-copy"><small>PASS &amp; PLAY SETUP</small><b>5×5 Tabletop Grid</b><p>Pick word packs (360+ words) and launch immediately!</p></div>'
      +'</div>'
      +'<div class="sec"><h3><span>🗂️ Word Packs</span></h3><div class="chips">'
        +Object.values(CN_PACKS).map(p=>'<button type="button" class="chip '+(cnSetup.packs.includes(p.id)?'on':'')+'" data-cn="tog-pack" data-v="'+p.id+'">'+p.ico+' '+p.name+' ('+p.words.length+')</button>').join("")
      +'</div></div>'
      +'<button type="button" class="ld-btn-gold" data-cn="start-off">🕵️ Deal 5×5 Grid!</button>'
    );
    return;
  }

  // OFFLINE GAMEPLAY
  if(cnScreen==="off-play"&&cnOff){
    const O=cnOff;
    const rLeft=cnCountLeft(O.cards,"red"),bLeft=cnCountLeft(O.cards,"blue");
    const isFin=(O.sub==="finished");
    cnMount(
      '<div class="cn-board-wrap">'
        +'<div class="cn-scorebar">'
          +'<div class="cn-sc-side red'+(O.turn==="red"&&!isFin?' active':'')+'"><span>🔴 Red</span><b>'+rLeft+'</b></div>'
          +'<div class="cn-turn-pill">'+(isFin?'🏆 DONE':(O.sub==="clue"?'GIVE CLUE':'GUESSING'))+'</div>'
          +'<div class="cn-sc-side blue'+(O.turn==="blue"&&!isFin?' active':'')+'"><span>🔵 Blue</span><b>'+bLeft+'</b></div>'
        +'</div>'
        +(isFin
          ?'<div class="cn-clue-bar '+O.winner+'" style="justify-content:center;text-align:center"><b style="color:#fff;font-size:15px">'+bgEsc(O.winReason)+'</b></div>'
          :(O.clue
            ?'<div class="cn-clue-bar '+O.turn+'"><span class="cn-clue-word">'+bgEsc(O.clue.word)+'</span><span class="cn-clue-cnt">'+(O.clue.num===99?'∞':O.clue.num)+'</span><span style="font-size:11.5px;font-weight:900;color:#cbd5e1">'+(O.guessesLeft>20?'Unlimited':(O.guessesLeft+' left'))+'</span></div>'
            :'<div class="cn-clue-bar '+O.turn+'"><span style="font-size:13px;font-weight:900;color:#fff">'+(O.turn==="red"?'🔴 RED':'🔵 BLUE')+' Spymaster: Peek key &amp; send 1-word clue</span><button type="button" class="chip on" style="padding:6px 10px;font-size:12px" data-cn="off-spy-tog">'+(cnOffSpyPeek?'🙈 Hide Key':'👁️ Spymaster Key')+'</button></div>'))
        +(cnOffSpyShield
          ?'<div class="dx-shield" style="padding:18px;margin:8px 0"><div style="font-size:36px">🕵️</div><h3>Spymasters Only!</h3><p class="idg-small">Make sure Field Operatives aren’t looking at the screen.</p><button type="button" class="ld-btn-gold" data-cn="off-spy-confirm">👁️ Reveal Secret Key</button></div>'
          :cnBoardHtml(O.cards,cnOffSpyPeek||isFin,false,O.sub==="guess",null))
        +(O.sub==="clue"&&!cnOffSpyShield?cnClueComposerHtml(false,O.turn):"")
        +(O.sub==="guess"
          ?'<div class="row" style="margin-top:10px;gap:8px">'
            +(cnSelIdx>=0&&!O.cards[cnSelIdx]?.rev?'<button type="button" class="ld-btn-gold" style="padding:12px" data-cn="off-confirm">🔎 Reveal “'+bgEsc(O.cards[cnSelIdx].w)+'”</button>':'<div class="idg-small" style="flex:1;text-align:center">Tap any card to select &amp; reveal!</div>')
            +(O.guessesMade>=1?'<button type="button" class="btn ghost" style="margin:0;width:auto;padding:11px 14px;white-space:nowrap" data-cn="off-end">⏭️ End Turn</button>':'')
          +'</div>':'')
        +(isFin?'<div style="margin-top:10px"><button type="button" class="ld-btn-gold" data-cn="start-off">🔄 Deal New 5×5 Grid!</button></div>':'')
      +'</div>'
      +'<div class="sec"><h3><span>📜 Mission Log</span></h3><div class="cn-log-list">'+O.log.slice(0,8).map(l=>'<div class="cn-log-row">'+bgEsc(l)+'</div>').join("")+'</div></div>'
    );
    return;
  }

  // ONLINE LOBBY
  if(cnScreen==="on-lobby"&&cnRoom){
    const {red,blue}=cnOnRoster();
    const cfg=cnState.cfg||{packs:["classic","pop","nature","tech"]};
    const myT=cnState.teams?.[H.uid]||(blue.includes(H.uid)?"blue":"red");
    const spyR=cnState.spyRed||"",spyB=cnState.spyBlue||"";
    cnMount(
      '<div class="idg-intro" style="text-align:center"><p>CODENAMES OPERATION CODE</p><div class="idg-code">'+cnRoom+'</div><p>Share with 2–14 agents (works in Quick Join too!)</p></div>'
      +'<div class="cn-team-cols">'
        +'<div class="cn-team-col red"><h4><span>🔴 Red Team</span><span>'+red.length+'</span></h4>'
          +red.map(id=>'<div class="cn-member">'+bgEsc(cnPlayers[id]?.name||"Agent")+(id===H.uid?' (You)':'')+(id===spyR?'<span class="cn-role-tag">👑 SPY</span>':'')+'</div>').join("")
          +'<div class="row" style="gap:5px;margin-top:6px">'
            +(myT!=="red"?'<button type="button" class="chip on" style="flex:1;font-size:11.5px;padding:7px" data-cn="on-team" data-v="red">Join Red</button>':'')
            +(myT==="red"&&spyR!==H.uid?'<button type="button" class="chip" style="flex:1;font-size:11.5px;padding:7px" data-cn="on-spy" data-v="red">👑 Be Spymaster</button>':'')
          +'</div>'
        +'</div>'
        +'<div class="cn-team-col blue"><h4><span>🔵 Blue Team</span><span>'+blue.length+'</span></h4>'
          +blue.map(id=>'<div class="cn-member">'+bgEsc(cnPlayers[id]?.name||"Agent")+(id===H.uid?' (You)':'')+(id===spyB?'<span class="cn-role-tag">👑 SPY</span>':'')+'</div>').join("")
          +'<div class="row" style="gap:5px;margin-top:6px">'
            +(myT!=="blue"?'<button type="button" class="chip on" style="flex:1;font-size:11.5px;padding:7px" data-cn="on-team" data-v="blue">Join Blue</button>':'')
            +(myT==="blue"&&spyB!==H.uid?'<button type="button" class="chip" style="flex:1;font-size:11.5px;padding:7px" data-cn="on-spy" data-v="blue">👑 Be Spymaster</button>':'')
          +'</div>'
        +'</div>'
      +'</div>'
      +(cnHost?(
        '<div class="sec"><h3><span>🗂️ Word Packs</span><button type="button" class="chip" style="font-size:11.5px;padding:5px 9px" data-cn="on-auto">🎲 Auto-Split Teams</button></h3><div class="chips">'
          +Object.values(CN_PACKS).map(p=>'<button type="button" class="chip '+((cfg.packs||[]).includes(p.id)?'on':'')+'" data-cn="on-tog-pack" data-v="'+p.id+'">'+p.ico+' '+p.name+'</button>').join("")
        +'</div></div>'
        +'<button type="button" class="ld-btn-gold" data-cn="on-start" '+((!red.length||!blue.length)?'disabled':'')+'>🕵️ Deal 5×5 Operation!</button>'
      ):'<div class="cah-wait-box">Pick your team &amp; Spymaster! Waiting for host to deal…</div>')
      +'<button type="button" class="btn ghost" data-cn="on-leave">'+(cnHost?'Close Operation':'Leave Operation')+'</button>'
    );
    return;
  }

  // ONLINE GAMEPLAY
  if(cnScreen==="on-play"&&cnRoom){
    const st=cnState||{};
    const cards=Array.isArray(st.cards)?st.cards:[];
    const myT=st.teams?.[H.uid]||"";
    const isSpy=(H.uid===st.spyRed||H.uid===st.spyBlue);
    const isFin=(st.phase==="finished");
    const rLeft=cnCountLeft(cards,"red"),bLeft=cnCountLeft(cards,"blue");
    const teamMembers=Object.keys(st.teams||{}).filter(id=>st.teams[id]===st.turn);
    const isActiveSpy=(st.sub==="clue"&&((st.turn==="red"&&H.uid===st.spyRed)||(st.turn==="blue"&&H.uid===st.spyBlue)));
    const canGuess=(st.sub==="guess"&&myT===st.turn&&(!isSpy||teamMembers.length<=1));
    const log=Array.isArray(st.log)?st.log:[];

    cnMount(
      '<div class="cn-board-wrap">'
        +'<div class="cn-scorebar">'
          +'<div class="cn-sc-side red'+(st.turn==="red"&&!isFin?' active':'')+'"><span>🔴 Red</span><b>'+rLeft+'</b></div>'
          +'<div class="cn-turn-pill">'+(isSpy?'👑 SPYMASTER':(myT?(myT==="red"?'🔴 AGENT':'🔵 AGENT'):'👁️ SPEC'))+'</div>'
          +'<div class="cn-sc-side blue'+(st.turn==="blue"&&!isFin?' active':'')+'"><span>🔵 Blue</span><b>'+bLeft+'</b></div>'
        +'</div>'
        +(isFin
          ?'<div class="cn-clue-bar '+st.winner+'" style="justify-content:center;text-align:center"><b style="color:#fff;font-size:15px">'+bgEsc(st.winReason)+'</b></div>'
          :(st.clue
            ?'<div class="cn-clue-bar '+st.turn+'"><span class="cn-clue-word">'+bgEsc(st.clue.word)+'</span><span class="cn-clue-cnt">'+(st.clue.num===99?'∞':st.clue.num)+'</span><span style="font-size:11.5px;font-weight:900;color:#cbd5e1">'+(st.guessesLeft>20?'Unlimited':(st.guessesLeft+' left'))+'</span></div>'
            :'<div class="cn-clue-bar '+st.turn+'"><span style="font-size:13px;font-weight:900;color:#fff">⏳ Waiting for '+(st.turn==="red"?'🔴 RED':'🔵 BLUE')+' Spymaster’s clue…</span></div>'))
        +cnBoardHtml(cards,isSpy||isFin,true,canGuess,st.sugs)
        +(isActiveSpy?cnClueComposerHtml(true,st.turn):"")
        +(canGuess
          ?'<div class="row" style="margin-top:10px;gap:8px">'
            +(cnSelIdx>=0&&!cards[cnSelIdx]?.rev?'<button type="button" class="ld-btn-gold" style="padding:12px" data-cn="on-confirm">🔎 Reveal “'+bgEsc(cards[cnSelIdx].w)+'”</button>':'<div class="idg-small" style="flex:1;text-align:center">Tap a word to suggest it, then Reveal!</div>')
            +((+st.guessesMade||0)>=1?'<button type="button" class="btn ghost" style="margin:0;width:auto;padding:11px 14px;white-space:nowrap" data-cn="on-end">⏭️ End Turn</button>':'')
          +'</div>':'')
        +(isFin?(cnHost?'<div style="margin-top:10px"><button type="button" class="ld-btn-gold" data-cn="on-start">🔄 Deal New 5×5 Operation!</button></div>':'<div class="cah-wait-box" style="margin-top:10px">Waiting for host to deal next match…</div>'):'')
      +'</div>'
      +'<div class="sec"><h3><span>📜 Mission Log</span></h3><div class="cn-log-list">'+log.slice(0,8).map(l=>'<div class="cn-log-row">'+bgEsc(l)+'</div>').join("")+'</div></div>'
    );
  }
}

// --- EVENTS ---
CHIF.input.onInput(["#cn-c-inp", "#cn-clue-inp", "#cn-join-code"],e=>{
  const t=e.target;
  if(t.id==="cn-join-code"){cnOnJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.id==="cn-clue-inp"){cnClueWord=t.value;return}
  if(t.id==="cn-c-inp"){cnCustomDraft=t.value;return}
},false);

CHIF.input.onClick(["data-cn"],async e=>{
  const b=e.target.closest("[data-cn]");
  if(!b)return;
  const a=b.dataset.cn;
  if(a==="home"){cnHome();return}
  if(a==="rules-open"){cnRulesOpen=true;window.CHIF_SFX?.play("modal");cnRender();return}
  if(a==="rules-close"){cnRulesOpen=false;cnRender();return}
  if(a==="custom-open"){cnCustomOpen=true;window.CHIF_SFX?.play("modal");cnRender();return}
  if(a==="custom-close"){cnCustomOpen=false;cnRender();return}
  if(a==="custom-save"){
    const parts=String(cnCustomDraft||"").split(/[\n,]+/).map(s=>s.trim().toUpperCase()).filter(s=>s.length>=2);
    if(!parts.length){cnErr="Type at least one word!";cnRender();return}
    const list=[...new Set([...parts,...cnLoadCustom()])];cnSaveCustom(list);
    cnCustomDraft="";cnErr="";window.CHIF_SFX?.play("coin");cnRender();return;
  }
  if(a==="custom-clear"){cnSaveCustom([]);cnRender();return}
  if(a==="back"){
    if(cnScreen==="hub"){cnHome();return}
    if(cnScreen==="on-start"||cnScreen==="off-setup"){cnOpenGame();return}
    if(cnScreen==="off-play"){cnScreen="off-setup";cnOff=null;cnRender();return}
    if(cnScreen==="on-lobby"||cnScreen==="on-play"){
      if(cnHost&&cnRoom)await update(cnR("bgState"),{phase:"closed"}).catch(()=>{});
      clearSession();cnStopOnline();cnOpenGame();return;
    }
    cnHome();return;
  }
  if(a==="go-on-start"){cnScreen="on-start";cnErr="";cnRender();return}
  if(a==="go-off-setup"){cnScreen="off-setup";cnErr="";cnRender();return}
  if(a==="tog-pack"){
    const s=new Set(cnSetup.packs);const id=b.dataset.v;
    if(s.has(id)&&s.size>1)s.delete(id);else s.add(id);
    cnSetup.packs=[...s];window.CHIF_SFX?.play("soft");cnRender();return;
  }
  if(a==="start-off"){cnStartOffline();return}
  if(a==="set-cnum"){cnClueNum=+b.dataset.v;window.CHIF_SFX?.play("soft");cnRender();return}
  if(a==="off-spy-tog"){
    if(cnOffSpyPeek){cnOffSpyPeek=false;cnOffSpyShield=false}
    else{cnOffSpyShield=true}
    window.CHIF_SFX?.play("soft");cnRender();return;
  }
  if(a==="off-spy-confirm"){cnOffSpyShield=false;cnOffSpyPeek=true;window.CHIF_SFX?.play("cardFlip");cnRender();return}
  if(a==="off-clue"){cnOffSubmitClue();return}
  if(a==="off-tile"){
    const i=+b.dataset.v;
    cnSelIdx=(cnSelIdx===i)?-1:i;
    window.CHIF_SFX?.play("soft");cnRender();return;
  }
  if(a==="off-confirm"&&cnSelIdx>=0){cnOffRevealCard(cnSelIdx);return}
  if(a==="off-end"){cnOffEndGuess();return}

  // Online
  if(a==="on-create"){
    cnBusy=true;cnErr="";cnRender();
    try{await cnOnCreate()}catch(err){cnErr=err.message||"Could not create operation."}
    cnBusy=false;cnRender();return;
  }
  if(a==="on-join"){
    const domCode=document.getElementById("cn-join-code")?.value||cnOnJoinCode;
    cnOnJoinCode=String(domCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    cnBusy=true;cnErr="";cnRender();
    try{await cnOnJoin(cnOnJoinCode)}catch(err){cnErr=err.message||"Could not join operation."}
    cnBusy=false;cnRender();return;
  }
  if(a==="on-team"&&cnRoom){
    const t=b.dataset.v==="blue"?"blue":"red";
    const patch={[H.uid]:t};
    await update(cnR("bgState/teams"),patch);
    const up={};
    if(t==="blue"&&cnState.spyRed===H.uid)up.spyRed="";
    if(t==="red"&&cnState.spyBlue===H.uid)up.spyBlue="";
    if(Object.keys(up).length)await update(cnR("bgState"),up);
    window.CHIF_SFX?.play("soft");return;
  }
  if(a==="on-spy"&&cnRoom){
    const t=b.dataset.v==="blue"?"blue":"red";
    await update(cnR("bgState"),t==="red"?{spyRed:H.uid}:{spyBlue:H.uid});
    window.CHIF_SFX?.play("coin");return;
  }
  if(a==="on-auto"&&cnHost){await cnOnAutoAssign();return}
  if(a==="on-tog-pack"&&cnHost){
    const cur=Array.isArray(cnState.cfg?.packs)?cnState.cfg.packs:["classic"];
    const s=new Set(cur);const id=b.dataset.v;
    if(s.has(id)&&s.size>1)s.delete(id);else s.add(id);
    await update(cnR("bgState/cfg"),{packs:[...s]});return;
  }
  if(a==="on-start"&&cnHost){await cnOnStartMatch();return}
  if(a==="on-clue"){await cnOnSubmitClue();return}
  if(a==="on-tile"){await cnOnToggleSug(+b.dataset.v);return}
  if(a==="on-confirm"&&cnSelIdx>=0){await cnOnRevealCard(cnSelIdx);return}
  if(a==="on-end"){await cnOnEndGuess();return}
  if(a==="on-leave"){
    if(cnHost&&cnRoom)await update(cnR("bgState"),{phase:"closed"}).catch(()=>{});
    clearSession();cnStopOnline();cnOpenGame();return;
  }
},false);



  return {
    id: "codenames",
    kind: "cn",
    title: "Codenames",
    open: cnOpenGame,
    onSync: async (code, isHost) => { cnRoom = code; cnHost = isHost; return cnOnSync(code, isHost); },
    stopAll: () => { cnStopOnline(); cnOff = null; cnScreen = ""; cnErr = ""; },
    render: cnRender,
    getScreen: () => cnScreen,
    getRoom: () => cnRoom,
    isHost: () => cnHost,
    startTournamentOffline: () => { cnStartOffline(); },
    extractTournamentResult: (ctx, h) => {
      if(cnRoom && cnState?.phase === "finished" && cnState.winner){
        const sig = "cn:" + cnRoom + ":" + (cnState.matchId || 1), wt = cnState.winner === "blue" ? 1 : 2;
        return { sig, rankedNames: [], winnerName: "", winTeam: wt, draw: false };
      }
      if(cnScreen === "off-play" && cnOff?.sub === "finished" && cnOff.winner){
        const wt = cnOff.winner === "blue" ? 1 : 2;
        return { sig: "cnoff:" + cnOff.winner + ":" + (cnOff.guessesMade || 0), rankedNames: [], winnerName: "", winTeam: wt, draw: false };
      }
      return null;
    }
  };

}
