/* ============================================================================
   CHIFCHAF Lazy Game Module — taboo (Phase 13 · v240)
   Loaded on demand via CHIF.loader.load('taboo')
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
// v176: TABOO — SMOOTH STUDIO CARD GAME, 150+ CARDS, LIVE BUZZER & ONLINE 2v2+
// ============================================================================
var tbScreen="",tbErr="",tbBusy=false,tbRulesOpen=false,tbCustomOpen=false;
var tbRoom="",tbHost=false,tbMeta={},tbPlayers={},tbState={},tbUn=[];
var tbOnJoinCode="",tbAnimCls="anim-in",tbStamp="",tbFlashBuzz=false,tbBusyAnim=false;
var tbTickRaf=null,tbLastSecBeep=-1,tbLastCardSeq=-1;
var tbOff=null;
var tbCustomDraft={word:"",f1:"",f2:"",f3:"",f4:"",f5:""};

const TB_CUSTOM_KEY="chif_taboo_custom_v1";
function tbLoadCustom(){
  try{const a=JSON.parse(localStorage.getItem(TB_CUSTOM_KEY)||"[]");return Array.isArray(a)?a:[]}catch(_){return []}
}
function tbSaveCustom(arr){
  try{localStorage.setItem(TB_CUSTOM_KEY,JSON.stringify(arr.slice(0,60)))}catch(_){}
}

const TB_DECKS={
  classic:{id:"classic",name:"Classics",ico:"🎭",cards:[
    ["UMBRELLA",["RAIN","WET","OPEN","STORM","HANDLE"]],
    ["PASSPORT",["TRAVEL","AIRPORT","COUNTRY","PHOTO","STAMP"]],
    ["ALARM CLOCK",["WAKE","MORNING","RING","BED","TIME"]],
    ["ELEVATOR",["LIFT","FLOOR","BUTTON","UP","BUILDING"]],
    ["TOOTHBRUSH",["TEETH","PASTE","MOUTH","CLEAN","MORNING"]],
    ["MIRROR",["REFLECTION","GLASS","LOOK","FACE","SELFIE"]],
    ["VACATION",["HOLIDAY","BEACH","TRIP","HOTEL","SUMMER"]],
    ["WEDDING",["MARRY","BRIDE","GROOM","RING","DRESS"]],
    ["LIBRARY",["BOOKS","QUIET","READ","BORROW","STUDY"]],
    ["FIREWORKS",["SKY","EXPLODE","NEW YEAR","COLOURS","LOUD"]],
    ["CAMPFIRE",["WOOD","TENT","MARSHMALLOW","BURN","FOREST"]],
    ["BACKPACK",["BAG","SCHOOL","SHOULDERS","ZIPPER","CARRY"]],
    ["SUBMARINE",["UNDERWATER","OCEAN","SHIP","NAVY","PERISCOPE"]],
    ["SNOWMAN",["WINTER","CARROT","COLD","ICE","WHITE"]],
    ["DETECTIVE",["CLUE","MYSTERY","POLICE","SOLVE","SHERLOCK"]],
    ["ROLLERCOASTER",["RIDE","THEME PARK","FAST","SCREAM","TRACK"]],
    ["MAGICIAN",["TRICK","RABBIT","HAT","WAND","ILLUSION"]],
    ["LIGHTHOUSE",["BEAM","SHIPS","OCEAN","TOWER","ROCKS"]],
    ["ASTRONAUT",["SPACE","MOON","ROCKET","NASA","SUIT"]],
    ["TREASURE",["GOLD","PIRATE","CHEST","MAP","ISLAND"]],
    ["GHOST",["SCARY","HAUNTED","WHITE","BOO","SPIRIT"]],
    ["SUNGLASSES",["SHADES","EYES","BRIGHT","SUMMER","BEACH"]],
    ["PILLOW",["SLEEP","BED","HEAD","SOFT","BLANKET"]],
    ["VAMPIRE",["BLOOD","DRACULA","BITE","BAT","GARLIC"]],
    ["DIAMOND",["RING","JEWEL","EXPENSIVE","SHINY","HARD"]],
    ["KARAOKE",["SING","MICROPHONE","SONG","LYRICS","BAR"]],
    ["PYRAMID",["EGYPT","PHARAOH","TRIANGLE","DESERT","TOMB"]],
    ["PARACHUTE",["JUMP","PLANE","SKY","FALL","LAND"]],
    ["SCARECROW",["FARM","BIRDS","FIELD","STRAW","CORN"]],
    ["HAMMOCK",["SWING","TREES","RELAX","BEACH","NAP"]]
  ]},
  pop:{id:"pop",name:"Pop Culture",ico:"🎬",cards:[
    ["HOLLYWOOD",["MOVIES","ACTORS","CALIFORNIA","OSCARS","SIGN"]],
    ["HARRY POTTER",["WIZARD","HOGWARTS","MAGIC","SCAR","WAND"]],
    ["SPIDER-MAN",["WEB","PETER PARKER","MARVEL","CLIMB","HERO"]],
    ["NETFLIX",["STREAM","MOVIES","SHOWS","CHILL","WATCH"]],
    ["TAYLOR SWIFT",["SINGER","ERAS","POP","GUITAR","SONGS"]],
    ["SHREK",["OGRE","GREEN","SWAMP","DONKEY","FIONA"]],
    ["BATMAN",["GOTHAM","JOKER","CAPE","BRUCE WAYNE","DARK"]],
    ["TITANIC",["SHIP","ICEBERG","SINK","JACK","ROSE"]],
    ["POKÉMON",["PIKACHU","CATCH","BALL","ASH","MONSTER"]],
    ["STAR WARS",["LIGHTSABER","FORCE","VADER","SPACE","JEDI"]],
    ["DISNEY",["MICKEY","CASTLE","PRINCESS","CARTOON","PIXAR"]],
    ["TIKTOK",["VIDEO","DANCE","SCROLL","VIRAL","APP"]],
    ["JURASSIC PARK",["DINOSAUR","T-REX","ISLAND","STEVEN","FOSSIL"]],
    ["BEYONCÉ",["QUEEN","SINGER","SINGLE LADIES","JAY-Z","POP"]],
    ["STRANGER THINGS",["UPSIDE DOWN","ELEVEN","NETFLIX","DEMOGORGON","80S"]],
    ["JAMES BOND",["007","SPY","SECRET","MARTINI","AGENT"]],
    ["SQUID GAME",["KOREA","RED LIGHT","MONEY","MASKS","SURVIVE"]],
    ["AVENGERS",["MARVEL","IRON MAN","THOR","HEROES","THANOS"]],
    ["SIMPSONS",["HOMER","YELLOW","BART","CARTOON","SPRINGFIELD"]],
    ["BARBIE",["PINK","DOLL","KEN","MOVIE","PLASTIC"]],
    ["SPOTIFY",["MUSIC","PLAYLIST","STREAM","SONGS","PODCAST"]],
    ["OSCARS",["AWARD","MOVIE","GOLD","RED CARPET","ACTOR"]],
    ["THE MATRIX",["NEO","RED PILL","SIMULATION","KEANU","CODE"]],
    ["FRIENDS",["SITCOM","COFFEE","NEW YORK","ROSS","RACHEL"]],
    ["MINIONS",["YELLOW","BANANA","GRU","DESPICABLE","OVERALLS"]],
    ["YOUTUBE",["VIDEOS","SUBSCRIBE","CHANNEL","WATCH","CREATOR"]]
  ]},
  sports:{id:"sports",name:"Sports",ico:"⚽",cards:[
    ["PENALTY KICK",["GOAL","FOOTBALL","SPOT","KEEPER","FOUL"]],
    ["WORLD CUP",["FOOTBALL","FIFA","TROPHY","COUNTRIES","FOUR YEARS"]],
    ["OLYMPICS",["MEDALS","GOLD","RINGS","ATHLETES","GAMES"]],
    ["MARATHON",["RUN","RACE","MILES","TIRED","FINISH"]],
    ["BASKETBALL",["HOOP","DUNKS","NBA","COURT","DRIBBLE"]],
    ["TENNIS",["RACKET","WIMBLEDON","SERVE","NET","BALL"]],
    ["BOXING",["GLOVES","RING","PUNCH","KNOCKOUT","FIGHT"]],
    ["SURFING",["WAVES","BOARD","OCEAN","BEACH","BALANCE"]],
    ["SKATEBOARD",["WHEELS","TRICK","RAMP","OLLIE","RIDE"]],
    ["GOALKEEPER",["SAVE","GLOVES","NET","BLOCK","SHOOT"]],
    ["CHAMPIONS LEAGUE",["EUROPE","FOOTBALL","TROPHY","FINAL","CLUBS"]],
    ["GOLF",["CLUB","HOLE","GREEN","SWING","TIGER"]],
    ["FORMULA 1",["RACING","CAR","FAST","TRACK","HAMILTON"]],
    ["SWIMMING",["POOL","WATER","LAPS","FREESTYLE","GOGGLES"]],
    ["GYMNASTICS",["FLIP","BALANCE","BEAM","FLEXIBLE","FLOOR"]],
    ["REFEREE",["WHISTLE","CARD","FOUL","RULES","JUDGE"]],
    ["OFFSIDE",["FLAG","PASS","DEFENDER","LINE","FOOTBALL"]],
    ["CRICKET",["BAT","WICKET","BOWL","PITCH","RUNS"]],
    ["ICE HOCKEY",["PUCK","SKATES","STICK","RINK","COLD"]],
    ["BOWLING",["STRIKE","PINS","LANE","BALL","ALLEY"]],
    ["ARCHERY",["BOW","ARROW","TARGET","BULLSEYE","SHOOT"]],
    ["SNOWBOARD",["MOUNTAIN","WINTER","SLOPE","SKI","COLD"]],
    ["WEIGHTLIFTING",["GYM","HEAVY","BARBELL","MUSCLE","BENCH"]],
    ["RED CARD",["SENT OFF","FOUL","REFEREE","FOOTBALL","OUT"]]
  ]},
  tech:{id:"tech",name:"Tech & Gaming",ico:"🎮",cards:[
    ["MINECRAFT",["BLOCKS","CREEPER","DIAMOND","BUILD","STEVE"]],
    ["BLUETOOTH",["WIRELESS","CONNECT","PAIR","HEADPHONES","PHONE"]],
    ["PASSWORD",["LOGIN","SECRET","TYPE","ACCOUNT","FORGOT"]],
    ["WI-FI",["INTERNET","ROUTER","SIGNAL","ONLINE","CONNECT"]],
    ["CONTROLLER",["BUTTONS","PLAYSTATION","XBOX","JOYSTICK","GAME"]],
    ["ARTIFICIAL INTELLIGENCE",["ROBOT","CHATGPT","SMART","MACHINE","COMPUTER"]],
    ["SMARTPHONE",["IPHONE","SCREEN","APPS","CALL","TOUCH"]],
    ["SCREENSHOT",["CAPTURE","IMAGE","PHONE","SAVE","PHOTO"]],
    ["HEADPHONES",["EARS","MUSIC","LISTEN","SOUND","AIRPODS"]],
    ["BATTERY",["CHARGE","POWER","DEAD","PERCENT","CABLE"]],
    ["KEYBOARD",["TYPE","KEYS","LETTERS","COMPUTER","SPACEBAR"]],
    ["VR HEADSET",["VIRTUAL","REALITY","EYES","3D","GAME"]],
    ["EMOJI",["FACE","TEXT","ICON","YELLOW","SMILE"]],
    ["FORTNITE",["BATTLE ROYALE","BUILD","BUS","DANCE","GAME"]],
    ["ALGORITHM",["CODE","FEED","MATH","SOCIAL","RECOMMEND"]],
    ["HACKER",["STEAL","CODE","COMPUTER","SECURITY","BREACH"]],
    ["DRONE",["FLY","CAMERA","REMOTE","PROPELLER","SKY"]],
    ["PODCAST",["AUDIO","TALK","EPISODE","LISTEN","MICROPHONE"]],
    ["SELFIE",["CAMERA","FRONT","PHOTO","POSE","PHONE"]],
    ["MARIO KART",["NINTENDO","SHELL","RACE","BANANA","LUIGI"]],
    ["USB DRIVE",["PLUG","STORAGE","FILES","COMPUTER","FLASH"]],
    ["SPAM EMAIL",["JUNK","INBOX","SCAM","DELETE","MESSAGE"]],
    ["PLAYSTATION",["SONY","CONSOLE","GAMES","CONTROLLER","PS5"]],
    ["CLOUD STORAGE",["ONLINE","FILES","SAVE","BACKUP","DRIVE"]]
  ]},
  food:{id:"food",name:"Food & Travel",ico:"🍕",cards:[
    ["PIZZA",["CHEESE","SLICE","ITALY","PEPPERONI","DOUGH"]],
    ["SUSHI",["JAPAN","FISH","RICE","ROLL","CHOPSTICKS"]],
    ["ESPRESSO",["COFFEE","SHOT","CAFFEINE","ITALY","WAKE"]],
    ["CROISSANT",["FRANCE","PASTRY","BUTTER","BREAKFAST","BAKERY"]],
    ["AVOCADO",["GREEN","TOAST","GUACAMOLE","PIT","FRUIT"]],
    ["CHOCOLATE",["SWEET","COCOA","BAR","DARK","MILK"]],
    ["EIFFEL TOWER",["PARIS","FRANCE","IRON","TALL","VIEW"]],
    ["AIRPORT",["PLANE","FLIGHT","LUGGAGE","SECURITY","GATE"]],
    ["ICE CREAM",["CONE","COLD","SCOOP","VANILLA","MELT"]],
    ["BURGER",["BUN","BEEF","CHEESE","FRIES","FAST FOOD"]],
    ["POPCORN",["CINEMA","MOVIE","BUTTER","CORN","SNACK"]],
    ["TACO",["MEXICO","SHELL","SALSA","TUESDAY","MEAT"]],
    ["PANCAKE",["SYRUP","BREAKFAST","STACK","BUTTER","FLAT"]],
    ["RAMEN",["NOODLES","JAPAN","BROTH","SOUP","BOWL"]],
    ["VENICE",["ITALY","CANALS","BOAT","GONDOLA","WATER"]],
    ["LONDON EYE",["WHEEL","THAMES","UK","BIG BEN","RIDE"]],
    ["KEBAB",["MEAT","SKEWER","GRILL","WRAP","GARLIC"]],
    ["DONUT",["HOLE","GLAZED","SWEET","FRIED","SPRINKLES"]],
    ["SUITCASE",["PACK","WHEELS","CLOTHES","TRAVEL","BAG"]],
    ["SMOOTHIE",["BLEND","FRUIT","DRINK","COLD","BERRY"]],
    ["LASAGNA",["PASTA","LAYERS","ITALY","CHEESE","OVEN"]],
    ["HOTEL",["ROOM","STAY","LOBBY","BED","CHECK IN"]],
    ["WAFFLE",["GRID","SYRUP","BREAKFAST","BELGIUM","CRISPY"]],
    ["MANGO",["TROPICAL","YELLOW","FRUIT","SWEET","JUICY"]]
  ]},
  hard:{id:"hard",name:"Hard Mode",ico:"🔥",cards:[
    ["DÉJÀ VU",["AGAIN","BEFORE","FEELING","MEMORY","HAPPENED"]],
    ["PROCRASTINATE",["DELAY","LATER","LAZY","WORK","DEADLINE"]],
    ["GRAVITY",["FALL","NEWTON","APPLE","EARTH","PULL"]],
    ["SARCASM",["JOKE","IRONY","TONE","MEAN","FUNNY"]],
    ["NOSTALGIA",["PAST","MEMORIES","CHILDHOOD","MISS","OLD"]],
    ["MIRAGE",["DESERT","WATER","ILLUSION","HEAT","FAKE"]],
    ["PARADOX",["CONTRADICTION","IMPOSSIBLE","LOGIC","TIME","TRUE"]],
    ["ECLIPSE",["SUN","MOON","SHADOW","DARK","SKY"]],
    ["CHARISMA",["CHARM","LEADER","ATTRACTIVE","PERSONALITY","CONFIDENT"]],
    ["CAMOUFLAGE",["HIDE","BLEND","ARMY","GREEN","INVISIBLE"]],
    ["HYPNOSIS",["SLEEP","MIND","SWING","WATCH","TRANCE"]],
    ["ALIBI",["EXCUSE","CRIME","PROVE","WHERE","INNOCENT"]],
    ["PHOBIA",["FEAR","SCARED","SPIDERS","HEIGHTS","ANXIETY"]],
    ["SILHOUETTE",["SHADOW","OUTLINE","DARK","SHAPE","LIGHT"]],
    ["PLAGIARISM",["COPY","CHEAT","ESSAY","STEAL","WORDS"]],
    ["LABYRINTH",["MAZE","LOST","WALLS","PUZZLE","MINOTAUR"]],
    ["ADRENALINE",["RUSH","HEART","FAST","THRILL","EXCITED"]],
    ["EUREKA",["IDEA","DISCOVER","ARCHIMEDES","AHA","FOUND"]],
    ["VENDETTA",["REVENGE","GRUDGE","ENEMY","PAYBACK","FEUD"]],
    ["METAPHOR",["COMPARE","POETRY","FIGURE","SPEECH","LIKE"]],
    ["INSOMNIA",["SLEEP","AWAKE","NIGHT","TIRED","BED"]],
    ["CATALYST",["SPARK","CHANGE","REACTION","SPEED","START"]],
    ["CLIFFHANGER",["ENDING","SUSPENSE","EPISODE","WAIT","NEXT"]],
    ["ULTIMATUM",["FINAL","CHOICE","DEMAND","OR ELSE","WARNING"]]
  ]}
};

var tbSetup={
  teamA:"Team Pink",
  teamB:"Team Blue",
  roundSec:60,
  targetScore:20,
  skipPenalty:false,
  decks:["classic","pop","sports","tech","food"]
};

function tbR(p){return ref(db,"rooms/"+tbRoom+"/"+p)}
function tbStopTimers(){
  if(tbTickRaf){clearInterval(tbTickRaf);tbTickRaf=null}
}
function tbBuildDeck(deckIds){
  const pool=[];
  (deckIds||["classic"]).forEach(id=>{
    const d=TB_DECKS[id];
    if(d)d.cards.forEach(([w,f])=>pool.push({w,f,cat:d.name}));
  });
  tbLoadCustom().forEach(c=>{if(c?.w&&Array.isArray(c.f))pool.push({w:c.w,f:c.f,cat:"Custom"})});
  for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}
  return pool;
}

function tbOpenGame(){
  tbStopTimers();tbStopOnline();
  tbScreen="hub";tbErr="";tbRulesOpen=false;tbCustomOpen=false;tbOff=null;
  window.CHIF_SFX?.play("modal");
  tbRender();
  try{if(typeof chifPushPresenceNow==="function")chifPushPresenceNow(false)}catch(_){}
}
function tbHome(){
  tbStopTimers();tbStopOnline();
  clearSession();stopPresence();
  tbScreen="";tbErr="";tbRulesOpen=false;tbCustomOpen=false;tbOff=null;
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else render();
  try{if(typeof catApplyHomeUi==="function")catApplyHomeUi(false)}catch(_){}
  try{if(typeof chifPushPresenceNow==="function")chifPushPresenceNow(false)}catch(_){}
}
function tbStopOnline(){
  tbStopTimers();
  tbUn.forEach(u=>{try{u()}catch(_){}});tbUn=[];
  tbRoom="";tbHost=false;tbMeta={};tbPlayers={};tbState={};
}

// Smooth 60fps ring updater (zero full-DOM thrash!)
function tbStartRingLoop(getEndAt,getTotalSec,onExpire){
  tbStopTimers();
  tbLastSecBeep=-1;
  const CIRC=2*Math.PI*31; // r=31 -> ~194.78
  const tick=()=>{
    const endAt=getEndAt();
    const total=Math.max(10,getTotalSec());
    if(!endAt)return;
    const leftMs=Math.max(0,endAt-Date.now());
    const leftSec=Math.ceil(leftMs/1000);
    const frac=Math.max(0,Math.min(1,leftMs/(total*1000)));
    const fg=document.getElementById("tb-ring-fg");
    const num=document.getElementById("tb-ring-num");
    const wrap=document.getElementById("tb-ring-wrap");
    if(fg)fg.style.strokeDashoffset=(CIRC*(1-frac)).toFixed(2);
    if(num)num.textContent=leftSec;
    if(wrap){
      wrap.classList.toggle("warn",leftSec<=20&&leftSec>10);
      wrap.classList.toggle("urg",leftSec<=10);
    }
    if(leftSec<=5&&leftSec>0&&leftSec!==tbLastSecBeep){
      tbLastSecBeep=leftSec;
      window.CHIF_SFX?.play("countdown",leftSec===1?1:0);
    }
    if(leftMs<=0){
      tbStopTimers();
      window.CHIF_SFX?.play("alarm");
      onExpire();
    }
  };
  tick();
  tbTickRaf=setInterval(tick,80);
}

// --- OFFLINE ENGINE ---
function tbStartOffline(){
  tbStopTimers();
  const deck=tbBuildDeck(tbSetup.decks);
  tbOff={
    teamA:String(tbSetup.teamA||"").trim()||"Team Pink",
    teamB:String(tbSetup.teamB||"").trim()||"Team Blue",
    scoreA:0,scoreB:0,
    activeTeam:"A", // "A" | "B"
    round:1,
    roundSec:+tbSetup.roundSec||60,
    targetScore:+tbSetup.targetScore||20,
    skipPenalty:!!tbSetup.skipPenalty,
    deck,idx:0,
    phase:"ready", // "ready" | "active" | "recap" | "finished"
    endAt:0,
    turnLog:[]
  };
  tbScreen="off-play";
  tbRender();
}
function tbOffCurCard(O){
  if(!O.deck.length)O.deck=tbBuildDeck(tbSetup.decks);
  return O.deck[O.idx%O.deck.length];
}
function tbOffBeginTurn(){
  const O=tbOff;if(!O)return;
  O.phase="active";
  O.turnLog=[];
  O.endAt=Date.now()+O.roundSec*1000;
  tbAnimCls="anim-in";tbStamp="";tbFlashBuzz=false;tbBusyAnim=false;
  window.CHIF_SFX?.play("dxChime");
  tbRender();
  tbStartRingLoop(()=>tbOff?.endAt||0,()=>tbOff?.roundSec||60,()=>{
    if(!tbOff||tbOff.phase!=="active")return;
    tbOff.phase="recap";
    tbOffCheckWin();
    tbRender();
  });
}
function tbOffCardAction(type){
  const O=tbOff;
  if(!O||O.phase!=="active"||tbBusyAnim)return;
  tbBusyAnim=true;
  const card=tbOffCurCard(O);
  if(type==="ok"){
    tbAnimCls="anim-correct";tbStamp="ok";tbFlashBuzz=false;
    window.CHIF_SFX?.play("coin");
  }else if(type==="skip"){
    tbAnimCls="anim-skip";tbStamp="";tbFlashBuzz=false;
    window.CHIF_SFX?.play("swoosh");
  }else{
    tbAnimCls="anim-buzz";tbStamp="buzz";tbFlashBuzz=true;
    window.CHIF_SFX?.play("alarm");
  }
  tbRender();
  setTimeout(()=>{
    if(!tbOff||tbOff.phase!=="active"){tbBusyAnim=false;return}
    tbOff.turnLog.push({w:card.w,res:type});
    if(type==="ok"){if(tbOff.activeTeam==="A")tbOff.scoreA++;else tbOff.scoreB++}
    else if(type==="buzz"){if(tbOff.activeTeam==="A")tbOff.scoreB++;else tbOff.scoreA++}
    else if(type==="skip"&&tbOff.skipPenalty){if(tbOff.activeTeam==="A")tbOff.scoreB++;else tbOff.scoreA++}
    tbOff.idx++;
    tbAnimCls="anim-in";tbStamp="";tbFlashBuzz=false;tbBusyAnim=false;
    tbRender();
  },290);
}
function tbOffToggleRecapItem(i){
  const O=tbOff;if(!O||!O.turnLog[i])return;
  const item=O.turnLog[i];
  const cycle={ok:"skip",skip:"buzz",buzz:"ok"};
  const prev=item.res,next=cycle[prev]||"ok";
  // Undo prev
  if(prev==="ok"){if(O.activeTeam==="A")O.scoreA--;else O.scoreB--}
  else if(prev==="buzz"||(prev==="skip"&&O.skipPenalty)){if(O.activeTeam==="A")O.scoreB--;else O.scoreA--}
  // Apply next
  item.res=next;
  if(next==="ok"){if(O.activeTeam==="A")O.scoreA++;else O.scoreB++}
  else if(next==="buzz"||(next==="skip"&&O.skipPenalty)){if(O.activeTeam==="A")O.scoreB++;else O.scoreA++}
  window.CHIF_SFX?.play("soft");
  tbRender();
}
function tbOffCheckWin(){
  const O=tbOff;if(!O)return false;
  if(O.scoreA>=O.targetScore||O.scoreB>=O.targetScore){
    if(O.scoreA!==O.scoreB){
      O.phase="finished";
      window.CHIF_SFX?.play("win");
      return true;
    }
  }
  return false;
}
function tbOffNextTurn(){
  const O=tbOff;if(!O)return;
  if(tbOffCheckWin()){tbRender();return}
  O.activeTeam=O.activeTeam==="A"?"B":"A";
  O.round++;
  O.phase="ready";
  O.turnLog=[];
  tbRender();
}

// --- ONLINE ENGINE (FIREBASE scState) ---
async function tbOnCreate(){
  if(!H.uid)throw Error("Signing in — wait 1 second and tap again.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  await set(ref(db,"rooms/"+code+"/meta"),{gameType:"taboo",hostUid:H.uid,createdAt:Date.now()});
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  await set(ref(db,"rooms/"+code+"/scState"),{
    phase:"waiting",
    cfg:{roundSec:tbSetup.roundSec,targetScore:tbSetup.targetScore,skipPenalty:!!tbSetup.skipPenalty,decks:tbSetup.decks},
    teams:{[H.uid]:"A"},
    scoreA:0,scoreB:0,activeTeam:"A",giverAIdx:0,giverBIdx:0,giverUid:"",
    round:1,cardSeq:0,curCard:null,deck:[],deckIdx:0,endAt:0,turnLog:[],lastEvent:null,matchId:Date.now()
  });
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("taboo",code,true,p);
  try{if(typeof chifStatsTrackRoom==="function")chifStatsTrackRoom("taboo","create")}catch(_){}
  await tbOnSync(code,true);
}
async function tbOnJoin(rawCode){
  const domVal=document.getElementById("tb-join-code")?.value||"";
  const code=String(rawCode||domVal||tbOnJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"taboo");
}
async function tbOnSync(code,isHost){
  tbStopOnline();tbStopTimers();
  tbRoom=code;tbHost=isHost;tbScreen="on-lobby";tbErr="";tbLastCardSeq=-1;
  tbUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="taboo"){tbOpenGame();return}
    tbMeta=s.val()||{};tbHost=(tbMeta.hostUid===H.uid);
    queueDraw("tb",tbRender);
  }));
  tbUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    tbPlayers=chifActivePlayersMap(s.val());
    queueDraw("tb",tbRender);
  }));
  tbUn.push(onValue(ref(db,"rooms/"+code+"/scState"),s=>{
    if(!s.exists()){tbScreen="on-lobby";queueDraw("tb",tbRender);return}
    const prev=tbState||{};
    const st=s.val()||{};
    tbState=st;
    if(st.phase==="closed"){
      clearSession();tbStopOnline();tbStopTimers();tbOpenGame();tbErr="Host closed the room.";tbRender();return;
    }
    if(st.phase==="waiting"){
      tbStopTimers();tbScreen="on-lobby";
    }else{
      tbScreen="on-play";
      // Play live SFX & smooth animation triggers on card changes
      if(+st.cardSeq!==tbLastCardSeq){
        tbLastCardSeq=+st.cardSeq||0;
        const ev=st.lastEvent;
        if(ev&&ev.type==="buzz"){
          tbFlashBuzz=true;tbStamp="buzz";tbAnimCls="anim-in";
          window.CHIF_SFX?.play("alarm");
          setTimeout(()=>{tbFlashBuzz=false;tbStamp="";queueDraw("tb",tbRender)},480);
        }else if(ev&&ev.type==="ok"){
          tbStamp="ok";tbAnimCls="anim-in";
          window.CHIF_SFX?.play("coin");
          setTimeout(()=>{tbStamp="";queueDraw("tb",tbRender)},360);
        }else if(ev&&ev.type==="skip"){
          tbAnimCls="anim-in";
          window.CHIF_SFX?.play("swoosh");
        }else{
          tbAnimCls="anim-in";
        }
      }
      if(st.phase==="active"&&st.endAt){
        if(prev.phase!=="active")window.CHIF_SFX?.play("dxChime");
        tbStartRingLoop(()=>tbState?.endAt||0,()=>+tbState?.cfg?.roundSec||60,()=>{
          if((tbHost||tbState.giverUid===H.uid)&&tbState.phase==="active"){
            tbOnFinishTurn();
          }
        });
      }else{
        tbStopTimers();
        if(st.phase==="finished"&&prev.phase!=="finished"){
          window.CHIF_SFX?.play("win");
          if(typeof chifAwardMatchCoins==="function"){
            const winTeam=(+st.scoreA||0)>=(+st.scoreB||0)?"A":"B";
            const tMap=st.teams||{};
            const winners=Object.keys(tMap).filter(id=>tMap[id]===winTeam);
            const losers=Object.keys(tMap).filter(id=>tMap[id]!==winTeam);
            if(winners.length)chifAwardMatchCoins("tb:"+code+":"+(st.matchId||1),[...winners,...losers],winners.length+losers.length,"Taboo");
          }
        }
      }
    }
    queueDraw("tb",tbRender);
  }));
  tbRender();
}

function tbOnTeamLists(){
  const tMap=tbState.teams||{};
  const ids=Object.keys(tbPlayers).filter(id=>!tbPlayers[id]?.spectator);
  const A=[],B=[];
  ids.forEach((id,i)=>{
    const t=tMap[id]||(i%2===0?"A":"B");
    if(t==="B")B.push(id);else A.push(id);
  });
  return {A,B};
}
async function tbOnStartMatch(){
  if(!tbHost||!tbRoom)return;
  let {A,B}=tbOnTeamLists();
  if(tbMeta?.trTeams?.t1&&tbMeta?.trTeams?.t2){const ta=tbMeta.trTeams.t1.filter(id=>tbPlayers[id]),tb=tbMeta.trTeams.t2.filter(id=>tbPlayers[id]);if(ta.length&&tb.length){A=ta;B=tb;}}
  if(!A.length||!B.length){tbErr="Put at least 1 player on Team Pink and 1 on Team Blue!";tbRender();return}
  const teams={};
  A.forEach(id=>teams[id]="A");B.forEach(id=>teams[id]="B");
  const cfg=tbState.cfg||{roundSec:60,targetScore:20,skipPenalty:false,decks:["classic","pop","sports","tech","food"]};
  const deck=tbBuildDeck(cfg.decks);
  await set(tbR("scState"),{
    phase:"ready",cfg,teams,teamAOrder:A,teamBOrder:B,
    scoreA:0,scoreB:0,activeTeam:"A",giverAIdx:0,giverBIdx:0,giverUid:A[0],
    round:1,cardSeq:1,curCard:deck[0],deck,deckIdx:0,endAt:0,turnLog:[],lastEvent:null,matchId:Date.now()
  });
}
async function tbOnBeginTurn(){
  if(!tbRoom||tbState.phase!=="ready")return;
  if(tbState.giverUid!==H.uid&&!tbHost)return;
  const sec=+tbState.cfg?.roundSec||60;
  const deck=Array.isArray(tbState.deck)&&tbState.deck.length?tbState.deck:tbBuildDeck(tbState.cfg?.decks);
  const idx=(+tbState.deckIdx||0)%deck.length;
  await update(tbR("scState"),{
    phase:"active",endAt:Date.now()+sec*1000,curCard:deck[idx],turnLog:[],lastEvent:{type:"start",ts:Date.now()},cardSeq:(+tbState.cardSeq||0)+1
  });
}
async function tbOnCardAction(type){
  if(!tbRoom||tbState.phase!=="active")return;
  const st=tbState;
  const myTeam=st.teams?.[H.uid]||"";
  const isGiver=(st.giverUid===H.uid);
  const isOpp=(myTeam&&myTeam!==st.activeTeam);
  if(type==="buzz"&&!isOpp&&!tbHost)return;
  if((type==="ok"||type==="skip")&&!isGiver&&!tbHost)return;
  const deck=Array.isArray(st.deck)&&st.deck.length?st.deck:tbBuildDeck(st.cfg?.decks);
  const curIdx=(+st.deckIdx||0)%deck.length;
  const curCard=st.curCard||deck[curIdx];
  const nextIdx=(curIdx+1)%deck.length;
  let scoreA=+st.scoreA||0,scoreB=+st.scoreB||0;
  if(type==="ok"){if(st.activeTeam==="A")scoreA++;else scoreB++}
  else if(type==="buzz"||(type==="skip"&&st.cfg?.skipPenalty)){if(st.activeTeam==="A")scoreB++;else scoreA++}
  const log=Array.isArray(st.turnLog)?[...st.turnLog]:[];
  log.push({w:curCard.w,res:type,by:tbPlayers[H.uid]?.name||"Player"});
  await update(tbR("scState"),{
    scoreA,scoreB,deckIdx:nextIdx,curCard:deck[nextIdx],turnLog:log,
    cardSeq:(+st.cardSeq||0)+1,lastEvent:{type,by:tbPlayers[H.uid]?.name||"Player",ts:Date.now()}
  });
}
async function tbOnFinishTurn(){
  if(!tbRoom||tbState.phase!=="active")return;
  const st=tbState;
  const tgt=+st.cfg?.targetScore||20;
  const fin=((+st.scoreA||0)>=tgt||(+st.scoreB||0)>=tgt)&&(+st.scoreA!==+st.scoreB);
  await update(tbR("scState"),{phase:fin?"finished":"recap",endAt:0});
}
async function tbOnNextTurn(){
  if(!tbRoom||tbState.phase!=="recap")return;
  if(!tbHost&&tbState.giverUid!==H.uid)return;
  const st=tbState;
  const nextTeam=st.activeTeam==="A"?"B":"A";
  const orderA=Array.isArray(st.teamAOrder)?st.teamAOrder:[];
  const orderB=Array.isArray(st.teamBOrder)?st.teamBOrder:[];
  let gA=+st.giverAIdx||0,gB=+st.giverBIdx||0;
  if(st.activeTeam==="A"&&orderA.length)gA=(gA+1)%orderA.length;
  if(st.activeTeam==="B"&&orderB.length)gB=(gB+1)%orderB.length;
  const nextGiver=nextTeam==="A"?(orderA[gA]||""):(orderB[gB]||"");
  const deck=Array.isArray(st.deck)&&st.deck.length?st.deck:tbBuildDeck(st.cfg?.decks);
  const nextIdx=((+st.deckIdx||0)+1)%deck.length;
  await update(tbR("scState"),{
    phase:"ready",activeTeam:nextTeam,giverAIdx:gA,giverBIdx:gB,giverUid:nextGiver,
    round:(+st.round||1)+1,deckIdx:nextIdx,curCard:deck[nextIdx],turnLog:[],endAt:0
  });
}

// --- RENDER ---
function tbMount(body){
  const key="tb:"+tbScreen+(tbRoom?(":"+(tbState.phase||"")+":"+(tbState.cardSeq||0)):"")+(tbOff?(":"+tbOff.phase+":"+tbOff.idx):"");
  renderToApp(key,
    '<div class="row b-page-head">'
      +'<button type="button" class="ib" data-tb="back" aria-label="Back">‹</button>'
      +'<h2 style="white-space:nowrap">⏱️ Taboo</h2>'
      +'<span style="flex:1"></span>'
      +'<button type="button" class="chip" data-tb="custom-open" style="padding:7px 10px;font-size:12.5px;white-space:nowrap;flex:none">+ Cards</button>'
      +'<button type="button" class="chip" data-tb="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? Rules</button>'
      +'<button type="button" class="chip" data-tb="home" style="white-space:nowrap;flex:none">Home</button>'
    +'</div>'
    +'<div class="b-flow">'
      +(tbErr?'<div class="idg-error">'+bgEsc(tbErr)+'</div>':'')
      +body
    +'</div>'
    +(tbRulesOpen?tbRulesModalHtml():"")
    +(tbCustomOpen?tbCustomModalHtml():"")
  );
}

function tbRulesModalHtml(){
  return '<div class="cg-modal-bg" data-tb="rules-close"><div class="cg-modal" onclick="event.stopPropagation()">'
    +'<div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>⏱️ How to Play Taboo</h3><button type="button" class="ib" data-tb="rules-close">✕</button></div>'
    +'<div class="idg-small" style="display:flex;flex-direction:column;gap:8px;line-height:1.5">'
      +'<p style="margin:0"><b>1. Describe Fast:</b> Get your team to shout the <b>Target Word</b> at the top of the card before the 60-second ring runs out!</p>'
      +'<p style="margin:0"><b>2. 🚫 5 Forbidden Words:</b> You CANNOT say any of the 5 red banned words (or parts/rhymes of them)!</p>'
      +'<p style="margin:0"><b>3. 🚨 Live Buzzer:</b> The opposing team watches your card and slams the <b>BUZZER</b> if you slip up — awarding THEM +1 point and skipping the card!</p>'
      +'<p style="margin:0"><b>4. Online Magic:</b> On your own phones, your teammates only see the Guess Radar (card hidden!), while the opposing team sees your card with a live 3D Arcade Buzzer!</p>'
    +'</div>'
  +'</div></div>';
}

function tbCustomModalHtml(){
  const list=tbLoadCustom();
  return '<div class="cg-modal-bg" data-tb="custom-close"><div class="cg-modal" onclick="event.stopPropagation()">'
    +'<div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>✍️ Custom Taboo Cards ('+list.length+')</h3><button type="button" class="ib" data-tb="custom-close">✕</button></div>'
    +'<div style="display:flex;flex-direction:column;gap:7px">'
      +'<input id="tb-c-word" value="'+bgEsc(tbCustomDraft.word)+'" placeholder="TARGET WORD (e.g. ARSENAL)">'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'
        +'<input id="tb-c-f1" value="'+bgEsc(tbCustomDraft.f1)+'" placeholder="Forbidden 1">'
        +'<input id="tb-c-f2" value="'+bgEsc(tbCustomDraft.f2)+'" placeholder="Forbidden 2">'
        +'<input id="tb-c-f3" value="'+bgEsc(tbCustomDraft.f3)+'" placeholder="Forbidden 3">'
        +'<input id="tb-c-f4" value="'+bgEsc(tbCustomDraft.f4)+'" placeholder="Forbidden 4">'
      +'</div>'
      +'<input id="tb-c-f5" value="'+bgEsc(tbCustomDraft.f5)+'" placeholder="Forbidden 5">'
      +'<button type="button" class="tb-btn-main" style="padding:11px" data-tb="custom-save">+ Save Custom Card</button>'
    +'</div>'
    +(list.length?'<div style="margin-top:10px;max-height:150px;overflow-y:auto;display:flex;flex-direction:column;gap:5px">'
      +list.map((c,i)=>'<div class="row" style="justify-content:space-between;background:rgba(255,255,255,.06);padding:6px 10px;border-radius:10px"><span style="font-size:12px"><b>'+bgEsc(c.w)+'</b> · '+bgEsc(c.f.join(", "))+'</span><button type="button" class="ib" style="width:28px;height:28px;font-size:12px" data-tb="custom-del" data-v="'+i+'">✕</button></div>').join("")
    +'</div>':'')
  +'</div></div>';
}

function tbCardHtml(card){
  if(!card)return "";
  return '<div class="tb-card '+tbAnimCls+'">'
    +'<div class="tb-card-head"><small>'+bgEsc(card.cat||"TABOO")+'</small><b>'+bgEsc(card.w)+'</b></div>'
    +'<div class="tb-forb-cap">DON’T SAY THESE WORDS</div>'
    +'<ul class="tb-forb-list">'
      +(card.f||[]).map(w=>'<li>'+bgEsc(w)+'</li>').join("")
    +'</ul>'
    +(tbStamp==='buzz'?'<div class="tb-stamp"><span>TABOO!</span></div>':(tbStamp==='ok'?'<div class="tb-stamp ok"><span>+1 POINT!</span></div>':''))
  +'</div>';
}

function tbRingHtml(initSec){
  const CIRC=(2*Math.PI*31).toFixed(2);
  return '<div class="tb-ring-wrap" id="tb-ring-wrap">'
    +'<svg class="tb-ring-svg" viewBox="0 0 74 74">'
      +'<circle class="tb-ring-bg" cx="37" cy="37" r="31"/>'
      +'<circle class="tb-ring-fg" id="tb-ring-fg" cx="37" cy="37" r="31" stroke-dasharray="'+CIRC+'" stroke-dashoffset="0"/>'
    +'</svg>'
    +'<span class="tb-ring-num" id="tb-ring-num">'+initSec+'</span>'
  +'</div>';
}

function tbDeckChipsHtml(selected,isOn){
  return '<div class="chips">'
    +Object.values(TB_DECKS).map(d=>'<button type="button" class="chip '+((selected||[]).includes(d.id)?'on':'')+'" data-tb="'+(isOn?'on-tog-deck':'tog-deck')+'" data-v="'+d.id+'">'+d.ico+' '+d.name+' ('+d.cards.length+')</button>').join("")
  +'</div>';
}

function tbRender(){
  if(!tbScreen)return;
  const art=window.CHIF_ART?.srcFor("taboo")||"";
  const heroArt=art?'<img class="tb-hero-art" src="'+art+'" alt="Taboo">':'';

  if(tbScreen==="hub"){
    tbMount(
      '<div class="tb-hero">'+heroArt
        +'<div class="tb-hero-copy"><small>PARTY SHOWDOWN · 150+ CARDS</small><b>Taboo</b><p>Beat the 60-second ring, describe fast without saying the 5 forbidden words, and slam the live 3D Arcade Buzzer!</p></div>'
      +'</div>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#db2777 0%,#6b21a8 100%);border-color:#fbcfe888" data-tb="go-on-start">'
        +'<span class="cg-m-ico">🌐</span><div><b>Online Multiplayer (2–14P · 2 Teams)</b><small>Clue-Giver sees card, Teammates guess blind &amp; Rivals get the live 3D Buzzer!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#0284c7 0%,#1e1b4b 100%);border-color:#7dd3fc66" data-tb="go-off-setup">'
        +'<span class="cg-m-ico">📱</span><div><b>Pass &amp; Play on 1 Phone (2 Teams)</b><small>Classic living-room Taboo with smooth swipe cards, buzzer stamp &amp; recap fixes!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
    );
    return;
  }

  if(tbScreen==="on-start"){
    tbMount(
      '<div class="tb-hero">'+heroArt
        +'<div class="tb-hero-copy"><small>ONLINE TABOO STUDIO</small><b>Host or Join a Match</b><p>Split into Team Pink vs Team Blue. Everyone gets the right screen automatically — no peeking!</p></div>'
      +'</div>'
      +'<button type="button" class="tb-btn-main" data-tb="on-create" '+(tbBusy?'disabled':'')+'>'+(tbBusy?'Creating Studio…':'👑 Host New Online Match')+'</button>'
      +'<div class="sec idg-code-entry"><h3>Join a Friend’s Match</h3><div class="row"><input id="tb-join-code" maxlength="7" value="'+bgEsc(tbOnJoinCode)+'" placeholder="7-CHAR CODE"><button type="button" class="chip on" style="padding:12px 16px" data-tb="on-join" '+(tbBusy?'disabled':'')+'>Join</button></div></div>'
    );
    return;
  }

  if(tbScreen==="off-setup"){
    tbMount(
      '<div class="tb-hero">'+heroArt
        +'<div class="tb-hero-copy"><small>PASS &amp; PLAY SETUP</small><b>2-Team Taboo</b><p>Pick your decks, timer &amp; target score.</p></div>'
      +'</div>'
      +'<div class="sec"><h3><span>👥 Team Names</span></h3><div class="row"><input id="tb-ta" value="'+bgEsc(tbSetup.teamA)+'" placeholder="Team Pink"><input id="tb-tb" value="'+bgEsc(tbSetup.teamB)+'" placeholder="Team Blue"></div></div>'
      +'<div class="sec"><h3><span>⏱️ Turn Timer</span></h3><div class="chips">'+[45,60,90].map(s=>'<button type="button" class="chip '+(tbSetup.roundSec===s?'on':'')+'" data-tb="set-sec" data-v="'+s+'">'+s+'s</button>').join("")+'</div>'
        +'<h3 style="margin-top:10px"><span>🏆 Target Score</span></h3><div class="chips">'+[15,20,30].map(n=>'<button type="button" class="chip '+(tbSetup.targetScore===n?'on':'')+'" data-tb="set-tgt" data-v="'+n+'">First to '+n+'</button>').join("")+'</div>'
        +'<h3 style="margin-top:10px"><span>⚙️ Skip Rule</span></h3><div class="chips"><button type="button" class="chip '+(tbSetup.skipPenalty?'on':'')+'" data-tb="tog-skipp">'+(tbSetup.skipPenalty?'Skip Gives Opponent +1':'Free Skips (Classic)')+'</button></div></div>'
      +'<div class="sec"><h3><span>🃏 Card Decks</span></h3>'+tbDeckChipsHtml(tbSetup.decks,false)+'</div>'
      +'<button type="button" class="tb-btn-main" data-tb="start-off">🚀 Start Taboo Show!</button>'
    );
    return;
  }

  // OFFLINE GAMEPLAY
  if(tbScreen==="off-play"&&tbOff){
    const O=tbOff;
    const curTeamName=O.activeTeam==="A"?O.teamA:O.teamB;
    const scoreHeader='<div class="tb-scores">'
      +'<div class="tb-team-box a'+(O.activeTeam==="A"?' active':'')+'"><small>'+bgEsc(O.teamA)+'</small><b>'+O.scoreA+'</b></div>'
      +tbRingHtml(O.phase==="active"?Math.max(0,Math.ceil((O.endAt-Date.now())/1000)):O.roundSec)
      +'<div class="tb-team-box b'+(O.activeTeam==="B"?' active':'')+'"><small>'+bgEsc(O.teamB)+'</small><b>'+O.scoreB+'</b></div>'
    +'</div>';

    if(O.phase==="finished"){
      const winNm=O.scoreA>O.scoreB?O.teamA:O.teamB;
      tbMount(
        '<div class="tb-studio" style="text-align:center">'
          +scoreHeader
          +'<div style="font-size:62px;margin:8px 0">🏆</div>'
          +'<small style="font-size:11px;font-weight:950;letter-spacing:2px;color:#fde047">TABOO CHAMPIONS</small>'
          +'<h2 style="font-size:28px;margin:4px 0 12px;color:#fff">'+bgEsc(winNm)+' WINS!</h2>'
          +'<button type="button" class="tb-btn-main" data-tb="start-off">🔄 Play Rematch!</button>'
          +'<button type="button" class="btn ghost" style="margin-top:8px" data-tb="go-off-setup">⚙️ Change Setup</button>'
        +'</div>'
      );
      return;
    }

    if(O.phase==="ready"){
      tbMount(
        '<div class="tb-studio" style="text-align:center">'
          +scoreHeader
          +'<div style="padding:20px 8px">'
            +'<span class="gg-pill gold">ROUND '+O.round+' · FIRST TO '+O.targetScore+'</span>'
            +'<h2 style="font-size:26px;margin:10px 0 6px;color:#fff">'+bgEsc(curTeamName)+'’s Turn!</h2>'
            +'<p class="idg-small" style="margin:0 0 16px">Hand the phone to the Clue-Giver. One opponent sits next to them watching the 5 forbidden words!</p>'
            +'<button type="button" class="tb-btn-main" data-tb="off-go">🎬 Start '+O.roundSec+'s Timer!</button>'
          +'</div>'
        +'</div>'
      );
      return;
    }

    if(O.phase==="recap"){
      tbMount(
        '<div class="tb-studio">'
          +scoreHeader
          +'<h3 style="text-align:center;margin:4px 0 8px;color:#fde047">⏰ TIME’S UP! Turn Recap</h3>'
          +'<p class="idg-small" style="text-align:center;margin:0 0 10px">Tap any card below to fix a disputed call before continuing:</p>'
          +'<div style="display:flex;flex-direction:column;gap:6px;margin-bottom:14px">'
            +(O.turnLog.length?O.turnLog.map((it,i)=>'<button type="button" class="row" style="justify-content:space-between;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.35);padding:9px 12px;border-radius:12px;color:#fff;cursor:pointer" data-tb="off-fix" data-v="'+i+'"><b>'+bgEsc(it.w)+'</b><span class="tb-feed-pill '+it.res+'">'+(it.res==='ok'?'✓ +1':(it.res==='buzz'?'🚨 BUZZ (-1)':'⏭ SKIP'))+'</span></button>').join(""):'<p class="idg-small" style="text-align:center">No cards scored this turn.</p>')
          +'</div>'
          +'<button type="button" class="tb-btn-main" data-tb="off-next">➡️ Next Team’s Turn</button>'
        +'</div>'
      );
      return;
    }

    // Active Turn
    const card=tbOffCurCard(O);
    tbMount(
      '<div class="tb-studio'+(tbFlashBuzz?' flash-buzz':'')+'">'
        +scoreHeader
        +'<div class="tb-card-stage">'+tbCardHtml(card)+'</div>'
        +'<div class="tb-act-grid">'
          +'<button type="button" class="tb-act-btn skip" data-tb="off-skip"><span>⏭ Skip</span><small>'+(O.skipPenalty?'Opp +1':'Free')+'</small></button>'
          +'<button type="button" class="tb-act-btn buzz" data-tb="off-buzz"><span>🚨 BUZZ!</span><small>Taboo!</small></button>'
          +'<button type="button" class="tb-act-btn ok" data-tb="off-ok"><span>✓ GOT IT!</span><small>+1 Point</small></button>'
        +'</div>'
      +'</div>'
    );
    return;
  }

  // ONLINE LOBBY
  if(tbScreen==="on-lobby"&&tbRoom){
    const {A,B}=tbOnTeamLists();
    const cfg=tbState.cfg||{roundSec:60,targetScore:20,skipPenalty:false,decks:["classic","pop","sports","tech","food"]};
    const myTeam=tbState.teams?.[H.uid]||(B.includes(H.uid)?"B":"A");
    tbMount(
      '<div class="idg-intro" style="text-align:center"><p>TABOO STUDIO CODE</p><div class="idg-code">'+tbRoom+'</div><p>Share with 2–14 friends (works in Quick Join too!)</p></div>'
      +'<div class="cn-team-cols">'
        +'<div class="cn-team-col red"><h4><span>💖 Team Pink</span><span>'+A.length+'</span></h4>'
          +A.map(id=>'<div class="cn-member">'+bgEsc(tbPlayers[id]?.name||"Player")+(id===H.uid?' (You)':'')+'</div>').join("")
          +(myTeam!=="A"?'<button type="button" class="chip on" style="width:100%;margin-top:4px" data-tb="on-team" data-v="A">Join Pink</button>':'')
        +'</div>'
        +'<div class="cn-team-col blue"><h4><span>💙 Team Blue</span><span>'+B.length+'</span></h4>'
          +B.map(id=>'<div class="cn-member">'+bgEsc(tbPlayers[id]?.name||"Player")+(id===H.uid?' (You)':'')+'</div>').join("")
          +(myTeam!=="B"?'<button type="button" class="chip on" style="width:100%;margin-top:4px" data-tb="on-team" data-v="B">Join Blue</button>':'')
        +'</div>'
      +'</div>'
      +(tbHost?(
        '<div class="sec"><h3><span>⏱️ Timer &amp; Target</span></h3><div class="chips">'
          +[45,60,90].map(s=>'<button type="button" class="chip '+((+cfg.roundSec||60)===s?'on':'')+'" data-tb="on-sec" data-v="'+s+'">'+s+'s</button>').join("")
          +[15,20,30].map(n=>'<button type="button" class="chip '+((+cfg.targetScore||20)===n?'on':'')+'" data-tb="on-tgt" data-v="'+n+'">To '+n+'</button>').join("")
        +'</div><h3 style="margin-top:10px"><span>🃏 Decks</span></h3>'+tbDeckChipsHtml(cfg.decks,true)+'</div>'
        +'<button type="button" class="tb-btn-main" data-tb="on-start" '+((!A.length||!B.length)?'disabled':'')+'>🚀 Launch Taboo Studio!</button>'
      ):'<div class="cah-wait-box">Pick your team! Waiting for host to start…</div>')
      +'<button type="button" class="btn ghost" data-tb="on-leave">'+(tbHost?'Close Studio':'Leave Studio')+'</button>'
    );
    return;
  }

  // ONLINE GAMEPLAY
  if(tbScreen==="on-play"&&tbRoom){
    const st=tbState||{};
    const myTeam=st.teams?.[H.uid]||"";
    const isGiver=(st.giverUid===H.uid);
    const isGuesser=(myTeam&&myTeam===st.activeTeam&&!isGiver);
    const isWatcher=(myTeam&&myTeam!==st.activeTeam);
    const giverNm=tbPlayers[st.giverUid]?.name||"Clue-Giver";
    const actTeamNm=st.activeTeam==="A"?"Team Pink":"Team Blue";
    const sec=+st.cfg?.roundSec||60;
    const scoreHeader='<div class="tb-scores">'
      +'<div class="tb-team-box a'+(st.activeTeam==="A"?' active':'')+'"><small>Team Pink</small><b>'+(+st.scoreA||0)+'</b></div>'
      +tbRingHtml(st.phase==="active"?Math.max(0,Math.ceil(((+st.endAt||0)-Date.now())/1000)):sec)
      +'<div class="tb-team-box b'+(st.activeTeam==="B"?' active':'')+'"><small>Team Blue</small><b>'+(+st.scoreB||0)+'</b></div>'
    +'</div>';

    if(st.phase==="finished"){
      const winNm=(+st.scoreA||0)>=(+st.scoreB||0)?"Team Pink":"Team Blue";
      tbMount(
        '<div class="tb-studio" style="text-align:center">'
          +scoreHeader
          +'<div style="font-size:62px;margin:8px 0">🏆</div>'
          +'<h2 style="font-size:28px;margin:4px 0 12px;color:#fff">'+winNm+' WINS!</h2>'
          +(tbHost?'<button type="button" class="tb-btn-main" data-tb="on-start">🔄 Play Rematch!</button>':'<div class="cah-wait-box">Waiting for host…</div>')
        +'</div>'
      );
      return;
    }

    if(st.phase==="ready"){
      tbMount(
        '<div class="tb-studio" style="text-align:center">'
          +scoreHeader
          +'<div style="padding:18px 8px">'
            +'<span class="gg-pill gold">ROUND '+(st.round||1)+' · '+actTeamNm.toUpperCase()+'</span>'
            +'<h2 style="font-size:24px;margin:10px 0 6px;color:#fff">🎤 '+bgEsc(giverNm)+' is Describing!</h2>'
            +'<p class="idg-small" style="margin:0 0 14px">'+(isGiver?'You’re up! Tap Start when your teammates are ready to listen.':(isGuesser?'Listen closely &amp; shout your guesses!':'You’re on BUZZER DUTY — watch the 5 banned words!'))+'</p>'
            +((isGiver||tbHost)?'<button type="button" class="tb-btn-main" data-tb="on-go">🎬 Start '+sec+'s Clock!</button>':'<div class="cah-wait-box">Waiting for '+bgEsc(giverNm)+' to start the clock…</div>')
          +'</div>'
        +'</div>'
      );
      return;
    }

    if(st.phase==="recap"){
      const log=Array.isArray(st.turnLog)?st.turnLog:[];
      tbMount(
        '<div class="tb-studio">'
          +scoreHeader
          +'<h3 style="text-align:center;margin:4px 0 10px;color:#fde047">⏰ Turn Complete — '+bgEsc(giverNm)+'</h3>'
          +'<div class="tb-feed" style="margin-bottom:14px">'
            +(log.length?log.map(it=>'<span class="tb-feed-pill '+it.res+'">'+bgEsc(it.w)+' · '+(it.res==='ok'?'✓':(it.res==='buzz'?'🚨':'⏭'))+'</span>').join(""):'<span class="idg-small">No cards played this turn.</span>')
          +'</div>'
          +((tbHost||isGiver)?'<button type="button" class="tb-btn-main" data-tb="on-next">➡️ Next Team’s Turn</button>':'<div class="cah-wait-box">Waiting for next turn…</div>')
        +'</div>'
      );
      return;
    }

    // Active Online Turn — Role-Separated!
    const log=Array.isArray(st.turnLog)?st.turnLog:[];
    let stageBody="";
    if(isGiver){
      stageBody='<div class="tb-card-stage">'+tbCardHtml(st.curCard)+'</div>'
        +'<div class="row" style="gap:9px">'
          +'<button type="button" class="tb-act-btn skip" style="flex:1" data-tb="on-skip"><span>⏭ Skip</span><small>'+(st.cfg?.skipPenalty?'Opp +1':'Free')+'</small></button>'
          +'<button type="button" class="tb-act-btn ok" style="flex:1.6" data-tb="on-ok"><span>✓ GOT IT!</span><small>+1 Point</small></button>'
        +'</div>';
    }else if(isWatcher){
      stageBody='<div style="text-align:center;margin-bottom:4px"><span class="gg-pill" style="background:#991b1b;color:#fecdd3">👀 WATCHING '+bgEsc(giverNm.toUpperCase())+' — DON’T LET THEM SLIP!</span></div>'
        +'<div class="tb-card-stage" style="min-height:265px">'+tbCardHtml(st.curCard)+'</div>'
        +'<div class="tb-buzzer-wrap"><button type="button" class="tb-buzzer" data-tb="on-buzz"><span>🚨</span><span>BUZZ!</span></button></div>';
    }else{
      // Teammate Guesser (or Spectator)
      stageBody='<div class="tb-card-stage"><div class="tb-radar">'
          +'<div class="tb-radar-ring">🎧</div>'
          +'<h3 style="margin:0 0 6px;color:#fff;font-size:20px">'+(isGuesser?'SHOUT YOUR GUESSES!':'👁️ SPECTATING LIVE')+'</h3>'
          +'<p class="idg-small" style="margin:0">'+bgEsc(giverNm)+' is describing a secret word right now!</p>'
          +'<div class="tb-feed">'
            +log.slice(-6).map(it=>'<span class="tb-feed-pill '+it.res+'">'+bgEsc(it.w)+' '+(it.res==='ok'?'✓':(it.res==='buzz'?'🚨':'⏭'))+'</span>').join("")
          +'</div>'
        +'</div></div>';
    }
    tbMount('<div class="tb-studio'+(tbFlashBuzz?' flash-buzz':'')+'">'+scoreHeader+stageBody+'</div>');
  }
}

// --- EVENTS + HOME BUTTON ---
(function(){
  const ensureTbHome=()=>{
    const app=document.getElementById("app");
    if(!app||!app.querySelector("h1")||app.querySelector("[data-tbhome]"))return;
    const refBtn=app.querySelector("[data-waihome],[data-sfhome],[data-bghome]");
    if(!refBtn)return;
    const b=document.createElement("button");
    b.type="button";b.className="btn m-tb";b.setAttribute("data-tbhome","1");
    b.innerHTML="⏱️ Taboo<small>60s Speed Describe · Live 3D Buzzer · 150+ Cards</small>";
    refBtn.parentNode.insertBefore(b,refBtn.nextSibling);
  };
  /* Phase 5: Classic Grid ensureTbHome observer removed */
})();

CHIF.input.onInput(["#tb-c-f1", "#tb-c-f2", "#tb-c-f3", "#tb-c-f4", "#tb-c-f5", "#tb-c-word", "#tb-join-code", "#tb-ta", "#tb-tb"],e=>{
  const t=e.target;
  if(t.id==="tb-join-code"){tbOnJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.id==="tb-ta"){tbSetup.teamA=t.value;return}
  if(t.id==="tb-tb"){tbSetup.teamB=t.value;return}
  if(t.id==="tb-c-word"){tbCustomDraft.word=t.value;return}
  if(t.id==="tb-c-f1"){tbCustomDraft.f1=t.value;return}
  if(t.id==="tb-c-f2"){tbCustomDraft.f2=t.value;return}
  if(t.id==="tb-c-f3"){tbCustomDraft.f3=t.value;return}
  if(t.id==="tb-c-f4"){tbCustomDraft.f4=t.value;return}
  if(t.id==="tb-c-f5"){tbCustomDraft.f5=t.value;return}
},false);

CHIF.input.onClick(["data-tb", "data-tbhome"],async e=>{
  if(e.target.closest("[data-tbhome]")){tbOpenGame();return}
  const b=e.target.closest("[data-tb]");
  if(!b)return;
  const a=b.dataset.tb;
  if(a==="home"){tbHome();return}
  if(a==="rules-open"){tbRulesOpen=true;window.CHIF_SFX?.play("modal");tbRender();return}
  if(a==="rules-close"){tbRulesOpen=false;tbRender();return}
  if(a==="custom-open"){tbCustomOpen=true;window.CHIF_SFX?.play("modal");tbRender();return}
  if(a==="custom-close"){tbCustomOpen=false;tbRender();return}
  if(a==="custom-save"){
    const w=String(tbCustomDraft.word||"").trim().toUpperCase();
    const f=[tbCustomDraft.f1,tbCustomDraft.f2,tbCustomDraft.f3,tbCustomDraft.f4,tbCustomDraft.f5].map(x=>String(x||"").trim().toUpperCase()).filter(Boolean);
    if(!w||f.length<3){tbErr="Enter a target word and at least 3 forbidden words!";tbRender();return}
    const list=tbLoadCustom();list.unshift({w,f});tbSaveCustom(list);
    tbCustomDraft={word:"",f1:"",f2:"",f3:"",f4:"",f5:""};tbErr="";
    window.CHIF_SFX?.play("coin");tbRender();return;
  }
  if(a==="custom-del"){
    const list=tbLoadCustom();list.splice(+b.dataset.v,1);tbSaveCustom(list);tbRender();return;
  }
  if(a==="back"){
    if(tbScreen==="hub"){tbHome();return}
    if(tbScreen==="on-start"||tbScreen==="off-setup"){tbOpenGame();return}
    if(tbScreen==="off-play"){tbStopTimers();tbScreen="off-setup";tbOff=null;tbRender();return}
    if(tbScreen==="on-lobby"||tbScreen==="on-play"){
      if(tbHost&&tbRoom)await update(tbR("scState"),{phase:"closed"}).catch(()=>{});
      clearSession();tbStopTimers();tbStopOnline();tbOpenGame();return;
    }
    tbHome();return;
  }
  if(a==="go-on-start"){tbScreen="on-start";tbErr="";tbRender();return}
  if(a==="go-off-setup"){tbScreen="off-setup";tbErr="";tbRender();return}
  if(a==="set-sec"){tbSetup.roundSec=+b.dataset.v||60;window.CHIF_SFX?.play("soft");tbRender();return}
  if(a==="set-tgt"){tbSetup.targetScore=+b.dataset.v||20;window.CHIF_SFX?.play("soft");tbRender();return}
  if(a==="tog-skipp"){tbSetup.skipPenalty=!tbSetup.skipPenalty;window.CHIF_SFX?.play("soft");tbRender();return}
  if(a==="tog-deck"){
    const s=new Set(tbSetup.decks);const id=b.dataset.v;
    if(s.has(id)&&s.size>1)s.delete(id);else s.add(id);
    tbSetup.decks=[...s];window.CHIF_SFX?.play("soft");tbRender();return;
  }
  if(a==="start-off"){tbStartOffline();return}
  if(a==="off-go"){tbOffBeginTurn();return}
  if(a==="off-ok"){tbOffCardAction("ok");return}
  if(a==="off-skip"){tbOffCardAction("skip");return}
  if(a==="off-buzz"){tbOffCardAction("buzz");return}
  if(a==="off-fix"){tbOffToggleRecapItem(+b.dataset.v);return}
  if(a==="off-next"){tbOffNextTurn();return}

  // Online
  if(a==="on-create"){
    tbBusy=true;tbErr="";tbRender();
    try{await tbOnCreate()}catch(err){tbErr=err.message||"Could not create studio."}
    tbBusy=false;tbRender();return;
  }
  if(a==="on-join"){
    const domCode=document.getElementById("tb-join-code")?.value||tbOnJoinCode;
    tbOnJoinCode=String(domCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    tbBusy=true;tbErr="";tbRender();
    try{await tbOnJoin(tbOnJoinCode)}catch(err){tbErr=err.message||"Could not join studio."}
    tbBusy=false;tbRender();return;
  }
  if(a==="on-team"&&tbRoom){await update(tbR("scState/teams"),{[H.uid]:b.dataset.v==="B"?"B":"A"});window.CHIF_SFX?.play("soft");return}
  if(a==="on-sec"&&tbHost){await update(tbR("scState/cfg"),{roundSec:+b.dataset.v||60});return}
  if(a==="on-tgt"&&tbHost){await update(tbR("scState/cfg"),{targetScore:+b.dataset.v||20});return}
  if(a==="on-tog-deck"&&tbHost){
    const cur=Array.isArray(tbState.cfg?.decks)?tbState.cfg.decks:["classic"];
    const s=new Set(cur);const id=b.dataset.v;
    if(s.has(id)&&s.size>1)s.delete(id);else s.add(id);
    await update(tbR("scState/cfg"),{decks:[...s]});return;
  }
  if(a==="on-start"&&tbHost){await tbOnStartMatch();return}
  if(a==="on-go"){await tbOnBeginTurn();return}
  if(a==="on-ok"){await tbOnCardAction("ok");return}
  if(a==="on-skip"){await tbOnCardAction("skip");return}
  if(a==="on-buzz"){await tbOnCardAction("buzz");return}
  if(a==="on-next"){await tbOnNextTurn();return}
  if(a==="on-leave"){
    if(tbHost&&tbRoom)await update(tbR("scState"),{phase:"closed"}).catch(()=>{});
    clearSession();tbStopTimers();tbStopOnline();tbOpenGame();return;
  }
},false);



  return {
    id: "taboo",
    kind: "tb",
    title: "Taboo",
    open: tbOpenGame,
    onSync: async (code, isHost) => { tbRoom = code; tbHost = isHost; return tbOnSync(code, isHost); },
    stopAll: () => { tbStopTimers(); tbStopOnline(); tbOff = null; tbScreen = ""; tbErr = ""; },
    render: tbRender,
    getScreen: () => tbScreen,
    getRoom: () => tbRoom,
    isHost: () => tbHost,
    startTournamentOffline: (ps, opts) => {
      const offTeams = opts?.offTeams;
      const ctx = opts?.ctx;
      tbOffCfg.teamA = offTeams && ctx?.t1 ? ctx.t1.join(" + ") : "Team Blue";
      tbOffCfg.teamB = offTeams && ctx?.t2 ? ctx.t2.join(" + ") : "Team Red";
      tbStartOffline();
    },
    extractTournamentResult: (ctx, h) => {
      if(tbRoom && tbState?.phase === "finished"){
        const sig = "tb:" + tbRoom + ":" + (tbState.matchId || 1), sa = +tbState.scoreA || 0, sb = +tbState.scoreB || 0, wt = sa > sb ? 1 : (sb > sa ? 2 : 3);
        return { sig, rankedNames: [], winnerName: "", winTeam: wt, teamScores: { s1: sa, s2: sb, winTeam: wt }, draw: wt === 3 };
      }
      if(tbScreen === "off-play" && tbOff?.phase === "finished"){
        const sa = +tbOff.scoreA || 0, sb = +tbOff.scoreB || 0, wt = sa > sb ? 1 : (sb > sa ? 2 : 3);
        return { sig: "tboff:" + sa + "-" + sb, rankedNames: [], winnerName: "", winTeam: wt, teamScores: { s1: sa, s2: sb, winTeam: wt }, draw: wt === 3 };
      }
      return null;
    }
  };

}
